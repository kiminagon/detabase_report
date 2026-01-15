import sqlite3 from 'sqlite3';
const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
  // 1. 海域テーブル (Sea Areas): 海域が要求するスペック
  db.run(`CREATE TABLE IF NOT EXISTS sea_areas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    description TEXT,
    required_depth INTEGER,   -- 要求潜水深度(m)
    required_temp_min INTEGER, -- 最低水温(℃)
    prey_type TEXT            -- 主な獲物 (魚群/イカ/プランクトン)
  )`);

  // 2. 鯨類テーブル (Whales): クジラのスペック
  db.run(`CREATE TABLE IF NOT EXISTS whales (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    max_depth INTEGER,        -- 最大潜水深度
    temp_tolerance_min INTEGER, -- 耐寒性
    diet_type TEXT            -- 食性
  )`);

  // データを投入（ここがレポートの「充実度」になります）
  const stmtSea = db.prepare("INSERT INTO sea_areas (name, description, required_depth, required_temp_min, prey_type) VALUES (?, ?, ?, ?, ?)");
  stmtSea.run("北極海 (Arctic Ocean)", "極寒の環境。分厚い脂肪と氷の下での活動能力が要求される。", 500, -2, "プランクトン");
  stmtSea.run("マリアナ海溝 (Deep Sea)", "深海。圧倒的な水圧に耐える潜水能力と、暗闇での索敵能力が要求される。", 1000, 4, "イカ");
  stmtSea.run("太平洋 沿岸部 (Coastal Pacific)", "温暖で浅い海域。俊敏な動きと多様な魚を捕食する能力が要求される。", 50, 15, "魚群");
  stmtSea.finalize();

  const stmtWhale = db.prepare("INSERT INTO whales (name, max_depth, temp_tolerance_min, diet_type) VALUES (?, ?, ?, ?)");
  stmtWhale.run("マッコウクジラ (Sperm Whale)", 3000, 4, "イカ");
  stmtWhale.run("ホッキョククジラ (Bowhead Whale)", 500, -5, "プランクトン");
  stmtWhale.run("バンドウイルカ (Bottlenose Dolphin)", 100, 10, "魚群");
  stmtWhale.run("シロナガスクジラ (Blue Whale)", 500, 5, "プランクトン");
  stmtWhale.finalize();

  console.log("データベースの作成とデータの投入が完了しました。");
});

db.close();