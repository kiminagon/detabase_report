import express from 'express';
import sqlite3 from 'sqlite3';
import cors from 'cors';

const app = express();
const port = 3000;
const db = new sqlite3.Database('./database.sqlite'); // さっき作ったDBを読む

app.use(cors());
app.use(express.json());

// 1. 海域リストを返すAPI
app.get('/api/areas', (req, res) => {
  db.all("SELECT * FROM sea_areas", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// 2. その海域に生息可能な（スペックを満たす）クジラを返すAPI
app.get('/api/match/:areaId', (req, res) => {
  const areaId = req.params.areaId;
  
  // まず海域のスペックを取得
  db.get("SELECT * FROM sea_areas WHERE id = ?", [areaId], (err, area) => {
    if (err || !area) return res.status(404).json({ error: "Area not found" });

    // クジラ全員と照合（SQLで絞り込んでもいいが、ロジックを見せるためJSで判定もアリ。今回はSQLでやります）
    // 条件: クジラの潜水能力 >= 海域の深さ AND クジラの耐寒性 <= 海域の水温 AND 食性が一致
    const query = `
      SELECT * FROM whales 
      WHERE max_depth >= ? 
      AND temp_tolerance_min <= ?
      AND diet_type = ?
    `;
    
    db.all(query, [area.required_depth, area.required_temp_min, area.prey_type], (err, whales) => {
      if (err) return res.status(500).json({ error: err.message });
      
      res.json({
        area_info: area,
        matched_whales: whales
      });
    });
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});