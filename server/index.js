import express from "express";
import sqlite3 from "sqlite3";
import cors from "cors";

const app = express();
app.use(cors());

const db = new sqlite3.Database("./db/cetacean.db");

app.get("/api/seas", (req, res) => {
    const sql = "SELECT * FROM seas";
  
    db.all(sql, (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(rows);
    });
  });
  
  app.get("/api/sea/:id", (req, res) => {
    const sql = `
      SELECT
        species.id,
        species.name,
        species.traits
      FROM habitats
      JOIN species ON habitats.species_id = species.id
      WHERE habitats.sea_id = ?
    `;
  
    db.all(sql, [req.params.id], (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(rows);
    });
  });

  app.listen(3001, () => {
    console.log("Server running on http://localhost:3001");
  });
  
  app.get("/api/search", (req, res) => {
    const keyword = `%${req.query.q}%`;
  
    const sql = `
      SELECT *
      FROM species
      WHERE traits LIKE ?
         OR adaptation LIKE ?
    `;
  
    db.all(sql, [keyword, keyword], (err, rows) => {
      res.json(rows);
    });
  });
  