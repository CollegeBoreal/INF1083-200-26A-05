const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, 'db.json');
app.use(cors());
app.use(express.json());

function readDb() { return JSON.parse(fs.readFileSync(DB_PATH, 'utf8')); }
function writeDb(db) { fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2)); }

app.get('/api/health', (_req, res) => res.json({ status: 'ok', app: 'BeautyBook API' }));
app.get('/api/services', (_req, res) => res.json(readDb().services));
app.get('/api/bookings', (_req, res) => res.json(readDb().bookings));

app.post('/api/bookings', (req, res) => {
  const { customerName, serviceId, date, time, notes = '' } = req.body || {};
  if (!customerName || !serviceId || !date || !time) {
    return res.status(400).json({ error: 'customerName, serviceId, date et time sont obligatoires.' });
  }
  const db = readDb();
  const service = db.services.find(item => item.id === Number(serviceId));
  if (!service) return res.status(404).json({ error: 'Prestation introuvable.' });
  const booking = { id: uuidv4(), customerName, serviceId: Number(serviceId), serviceName: service.name, date, time, notes, status: 'pending', createdAt: new Date().toISOString() };
  db.bookings.push(booking);
  writeDb(db);
  res.status(201).json(booking);
});

app.listen(PORT, '0.0.0.0', () => console.log(`BeautyBook API listening on port ${PORT}`));
