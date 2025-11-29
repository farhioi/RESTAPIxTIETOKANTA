// database.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Luodaan / avataan tietokanta plants.db
const dbPath = path.join(__dirname, 'plants.db');
const db = new sqlite3.Database(dbPath);

function initDatabase() {
  db.serialize(() => {
    // 1. Luodaan taulu jos ei ole
    db.run(
      `CREATE TABLE IF NOT EXISTS plants (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        species TEXT NOT NULL,
        location TEXT,
        watering_frequency TEXT,
        notes TEXT
      )`,
      (err) => {
        if (err) {
          console.error('Virhe taulua luodessa:', err);
          return;
        }
      }
    );

    // 2. Tarkistetaan onko taulussa dataa
    db.get('SELECT COUNT(*) AS count FROM plants', (err, row) => {
      if (err) {
        console.error('Virhe laskettaessa rivejä:', err);
        return;
      }

      if (row.count === 0) {
        console.log('Taulu tyhjä, lisätään testidata...');

        const stmt = db.prepare(
          `INSERT INTO plants 
           (name, species, location, watering_frequency, notes)
           VALUES (?, ?, ?, ?, ?)`
        );

        const plants = [
          ['Monstera', 'Monstera deliciosa', 'Olohuone ikkuna', 'Kerran viikossa', 'Kasvaa hyvin'],
          ['Rauhanlilja', 'Spathiphyllum', 'Makuuhuone', 'Kahdesti viikossa', 'Pitää varjosta'],
          ['Kaktus', 'Echinopsis', 'Keittiö', 'Kerran kuussa', 'Kastele harvoin'],
          ['Orkidea', 'Phalaenopsis', 'Kylpyhuone', 'Kerran viikossa', 'Vaatii kosteutta'],
          ['Joulutähti', 'Euphorbia pulcherrima', 'Olohuone pöytä', 'Kahdesti viikossa', 'Ei pidä vedosta'],
          ['Peikonlehti mini', 'Monstera adansonii', 'Työpöytä', 'Kerran viikossa', 'Tarvitsee tukikepin']
        ];

        plants.forEach((p) => stmt.run(p));
        stmt.finalize(() => {
          console.log('Testidata lisätty!');
        });
      } else {
        console.log(`Taulussa on jo ${row.count} riviä, ei lisätä testidataa.`);
      }
    });
  });
}

module.exports = {
  db,
  initDatabase,
};
