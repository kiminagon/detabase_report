--　バックで動かしてるsqlまとめ
CREATE TABLE Sea (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    temperature TEXT,
    depth INTEGER,
    prey TEXT,
    noise_level TEXT,
    ice BOOLEAN
);


CREATE TABLE Cetacean (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    size TEXT,
    diving_ability INTEGER,
    sociality TEXT,
    diet TEXT,
    migration BOOLEAN
);


CREATE TABLE Habitat (
    sea_id INTEGER,
    cetacean_id INTEGER,
    match_score INTEGER,
    notes TEXT,
    PRIMARY KEY (sea_id, cetacean_id),
    FOREIGN KEY (sea_id) REFERENCES Sea(id),
    FOREIGN KEY (cetacean_id) REFERENCES Cetacean(id)
);

INSERT INTO Sea VALUES
(1, '南極海', '低', 4000, 'オキアミ', '低', 1),
(2, '北太平洋', '中', 5000, '魚類', '中', 0);

INSERT INTO Cetacean VALUES
(1, 'シロナガスクジラ', '超大型', 500, '低', 'オキアミ', 1),
(2, 'シャチ', '大型', 300, '高', '魚類', 0);

INSERT INTO Habitat VALUES
(1, 1, 95, 'オキアミ密度が高く巨大個体に適する'),
(1, 2, 40, '餌資源はあるが社会性が合わない'),
(2, 2, 90, '狩猟対象と水温が適合');

SELECT
    Sea.name AS sea,
    Cetacean.name AS whale,
    Habitat.match_score,
    Habitat.notes
FROM Habitat
JOIN Sea ON Habitat.sea_id = Sea.id
JOIN Cetacean ON Habitat.cetacean_id = Cetacean.id
WHERE Sea.name = '南極海'
ORDER BY Habitat.match_score DESC;
