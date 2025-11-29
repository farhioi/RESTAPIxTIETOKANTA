// server.js
const express = require('express');
const path = require('path');
const { db, initDatabase } = require('./database');

const app = express();
const PORT = 3001;

// Alusta tietokanta
initDatabase();

// Palvellaan index.html ym. tästä samasta kansiosta
app.use(express.static(path.join(__dirname)));

// Hae kaikki kasvit
app.get('/plants', (req, res) => {
  db.all('SELECT * FROM plants', [], (err, rows) => {
    if (err) {
      console.error('Virhe haettaessa kasveja:', err);
      return res.status(500).json({ error: 'Tietokantavirhe' });
    }
    res.json(rows);
  });
});

// Hae kasvi ID:llä
app.get('/plants/:id', (req, res) => {
  const id = req.params.id;

  db.get('SELECT * FROM plants WHERE id = ?', [id], (err, row) => {
    if (err) {
      console.error('Virhe haettaessa kasvia:', err);
      return res.status(500).json({ error: 'Tietokantavirhe' });
    }

    if (!row) {
      return res.status(404).json({ error: 'Kasvia ei löytynyt' });
    }

    res.json(row);
  });
});

// Käynnistä palvelin
app.listen(PORT, () => {
  console.log(`Kasvipalvelin käynnissä: http://localhost:${PORT}`);
});

