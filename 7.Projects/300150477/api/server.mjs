import { compareRoutes } from './routes.mjs';
import { searchPlaces } from './places.mjs';
import { getTorontoWeather } from './weather.mjs';
import 'dotenv/config';
import express from 'express';
import { MongoClient } from 'mongodb';

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.disable('x-powered-by');
app.use(express.json({ limit: '8kb' }));

const client = new MongoClient(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 5000,
});

const database = client.db('nexus');
const favorites = database.collection('favorites');

app.get('/api/weather', getTorontoWeather);

app.get('/api/places', searchPlaces);

app.post('/api/routes/compare', compareRoutes);

app.get('/api/health', (request, response) => {
  response.json({ service: 'NEXUS API', status: 'ok' });
});

app.get('/api/favorites', async (request, response) => {
  const destinations = await favorites.find().sort({ name: 1 }).toArray();
  response.json(destinations);
});

app.post('/api/favorites', async (request, response) => {
  const { name, address } = request.body ?? {};

  if (
    typeof name !== 'string' || !name.trim() || name.trim().length > 100 ||
    typeof address !== 'string' || !address.trim() || address.trim().length > 250
  ) {
    return response.status(400).json({ error: 'Nom ou adresse invalide.' });
  }

  const favorite = { name: name.trim(), address: address.trim() };

  await favorites.updateOne(favorite, { $setOnInsert: favorite }, { upsert: true });
  response.json(favorite);
});

app.use((error, request, response, next) => {
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'JSON invalide.' });
  }

  if (error.type === 'entity.too.large') {
    return response.status(413).json({ error: 'Requête trop volumineuse.' });
  }

  response.status(500).json({ error: 'Erreur du serveur NEXUS.' });
});

try {
  await client.connect();
  await database.command({ ping: 1 });

  app.listen(port, '127.0.0.1', () => {
    console.log('MongoDB connecté à la base nexus.');
    console.log(`NEXUS API disponible sur http://127.0.0.1:${port}`);
  });
} catch (error) {
  console.error(`Connexion MongoDB impossible (${error.name}).`);
  await client.close();
  process.exitCode = 1;
}