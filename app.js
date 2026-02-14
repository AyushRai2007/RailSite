// server.js
require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const morgan = require('morgan');

const app = express();
app.use(cors()); // For dev; tighten in prod
app.use(express.json());
app.use(morgan('dev'));
app.use(express.static('public')); 

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'railswift',
  port: Number(process.env.DB_PORT || 3306),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const q = async (sql, params=[]) => {
  const [rows] = await pool.execute(sql, params);
  return rows;
};

// Utilities
const parseTimeToMinutes = t => {
  if (!t) return 0;
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};
const durationText = mins => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}h ${m}m`;
};

// Health check
app.get('/api/health', async (req, res) => {
  try {
    await q('SELECT 1');
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Stations (basic autocomplete)
app.get('/api/stations', async (req, res) => {
  const { q: term = '' } = req.query;
  const like = `%${term}%`;
  const rows = await q(
    `SELECT code, name FROM stations
     WHERE code LIKE ? OR name LIKE ?
     ORDER BY CASE WHEN code LIKE ? THEN 0 ELSE 1 END, name
     LIMIT 15`,
    [like, like, `${term}%`]
  );
  res.json(rows);
});

// Search trains
app.get('/api/search-trains', async (req, res) => {
  try {
    let { from, to, date } = req.query;
    if (!from || !to || !date) {
      return res.status(400).json({ error: 'from, to, and date are required' });
    }
    from = String(from).toUpperCase().trim();
    to = String(to).toUpperCase().trim();

    const rows = await q(
      `SELECT
         t.id, t.number, t.name,
         s1.code AS from_code, s1.name AS from_name,
         s2.code AS to_code,   s2.name AS to_name,
         r1.departure_time AS dep_time, r1.day_offset AS dep_offset,
         r2.arrival_time   AS arr_time, r2.day_offset AS arr_offset
       FROM trains t
       JOIN train_routes r1 ON r1.train_id = t.id
       JOIN train_routes r2 ON r2.train_id = t.id
       JOIN stations s1 ON s1.id = r1.station_id
       JOIN stations s2 ON s2.id = r2.station_id
       WHERE s1.code = ? AND s2.code = ? AND r1.seq < r2.seq
       ORDER BY t.number`,
      [from, to]
    );

    const results = rows.map(r => {
      const depMin = parseTimeToMinutes(r.dep_time);
      const arrMin = parseTimeToMinutes(r.arr_time);
      const durationMinutes = (r.arr_offset - r.dep_offset) * 1440 + (arrMin - depMin);
      return {
        trainNumber: r.number,
        trainName: r.name,
        from: { code: r.from_code, name: r.from_name, time: r.dep_time, dayOffset: r.dep_offset },
        to:   { code: r.to_code,   name: r.to_name,   time: r.arr_time, dayOffset: r.arr_offset },
        date,
        durationMinutes,
        durationText: durationText(durationMinutes)
      };
    });

    res.json({ count: results.length, results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Live status
app.get('/api/live-status', async (req, res) => {
  try {
    const { train, date } = req.query;
    if (!train || !date) return res.status(400).json({ error: 'train and date are required' });

    // lookup by number then name
    let t = await q('SELECT id, number, name FROM trains WHERE number = ? LIMIT 1', [train]);
    if (t.length === 0) {
      t = await q('SELECT id, number, name FROM trains WHERE name LIKE ? LIMIT 1', [`%${train}%`]);
    }
    if (t.length === 0) return res.status(404).json({ error: 'Train not found' });

    const trainRow = t[0];
    const ls = await q(
      `SELECT ls.status_date, ls.last_update, ls.status, ls.delay_minutes, ls.eta_next,
              s.code AS last_station_code, s.name AS last_station_name
       FROM live_status ls
       LEFT JOIN stations s ON s.id = ls.last_station_id
       WHERE ls.train_id = ? AND ls.status_date = ? LIMIT 1`,
      [trainRow.id, date]
    );
    if (ls.length === 0) return res.status(404).json({ error: 'No live status for the given date' });

    res.json({ train: trainRow, live: ls[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// PNR
app.get('/api/pnr/:pnr', async (req, res) => {
  try {
    const { pnr } = req.params;
    if (!/^\d{10}$/.test(pnr)) return res.status(400).json({ error: 'PNR must be 10 digits' });

    const rows = await q(
      `SELECT p.pnr, p.status, p.coach, p.seat, p.journey_date,
              t.number, t.name,
              fs.code AS from_code, fs.name AS from_name,
              ts.code AS to_code, ts.name AS to_name
       FROM pnrs p
       JOIN trains t ON t.id = p.train_id
       JOIN stations fs ON fs.id = p.from_station_id
       JOIN stations ts ON ts.id = p.to_station_id
       WHERE p.pnr = ? LIMIT 1`,
      [pnr]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'PNR not found' });

    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));