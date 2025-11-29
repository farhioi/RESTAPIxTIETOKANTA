// server.js
const express = require('express');
const path = require('path');
const { db, initDatabase } = require('./database');

const app = express();
const PORT = 3000;

// Alustetaan tietokanta käynnistyessä
initDatabase();

// JSON-bodyjen käsittelyä varten (jos myöhemmin lisäät POST/PUT ym.)
app.use(express.json());

// Palvellaan index.html + mahdolliset muut tiedostot samasta kansiosta
app.use(express.static(path.join(__dirname)));

// GET /plants – hae kaikki kasvit
app.get('/plants', (req, res) => {
  db.all('SELECT * FROM plants', [], (err, rows) => {
    if (err) {
      console.error('Virhe haettaessa kasveja:', err);
      return res.status(500).json({ error: 'Tietokantavirhe' });
    }
    res.json(rows);
  });
});

// GET /plants/:id – hae yksi kasvi id:n perusteella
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

// Käynnistetään palvelin
app.listen(PORT, () => {
  console.log(`Palvelin käynnissä: http://localhost:${PORT}`);
});
