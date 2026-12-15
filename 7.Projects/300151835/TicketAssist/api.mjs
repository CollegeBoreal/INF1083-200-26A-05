import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const db = new DatabaseSync(process.env.TICKET_ASSIST_DB ?? fileURLToPath(new URL('./tickets.db', import.meta.url)));
db.exec(`CREATE TABLE IF NOT EXISTS tickets (
  id INTEGER PRIMARY KEY, titre TEXT NOT NULL,
  description TEXT NOT NULL, ferme INTEGER NOT NULL DEFAULT 0
)`);

const selectAll = db.prepare('SELECT * FROM tickets ORDER BY id DESC');
const insert = db.prepare('INSERT INTO tickets (titre, description) VALUES (?, ?) RETURNING *');
const close = db.prepare('UPDATE tickets SET ferme = 1 WHERE id = ? RETURNING *');
const presenter = row => ({ ...row, ferme: Boolean(row.ferme) });

function repondre(res, status, contenu) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(contenu));
}

async function lireCorps(req) {
  let total = 0;
  const blocs = [];
  for await (const bloc of req) {
    total += bloc.length;
    if (total > 8192) throw new Error('Requête trop grande');
    blocs.push(bloc);
  }
  return JSON.parse(Buffer.concat(blocs).toString('utf8'));
}

createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  try {
    if (req.method === 'GET' && path === '/tickets') {
      return repondre(res, 200, selectAll.all().map(presenter));
    }
    if (req.method === 'POST' && path === '/tickets') {
      let data;
      try {
        data = await lireCorps(req);
      } catch {
        return repondre(res, 400, { erreur: 'JSON invalide' });
      }
      const titre = typeof data?.titre === 'string' ? data.titre.trim() : '';
      const description = typeof data?.description === 'string' ? data.description.trim() : '';
      if (!titre || titre.length > 80 || !description || description.length > 500) {
        return repondre(res, 400, { erreur: 'Titre ou description invalide' });
      }
      return repondre(res, 201, presenter(insert.get(titre, description)));
    }
    const match = /^\/tickets\/([1-9][0-9]*)\/fermer$/.exec(path);
    if (req.method === 'PATCH' && match && Number.isSafeInteger(Number(match[1]))) {
      const ticket = close.get(Number(match[1]));
      return ticket ? repondre(res, 200, presenter(ticket)) : repondre(res, 404, { erreur: 'Ticket introuvable' });
    }
    return repondre(res, 404, { erreur: 'Route inconnue' });
  } catch (error) {
    console.error(error);
    return repondre(res, 500, { erreur: 'Erreur du serveur' });
  }
}).listen(Number(process.env.TICKET_ASSIST_PORT ?? 3210), '127.0.0.1', () => {
  console.log('Ticket Assist API prête');
});
