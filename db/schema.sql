CREATE TABLE seas (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT
);

CREATE TABLE species (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  traits TEXT,
  adaptation TEXT
);

CREATE TABLE habitats (
  sea_id INTEGER,
  species_id INTEGER,
  PRIMARY KEY (sea_id, species_id),
  FOREIGN KEY (sea_id) REFERENCES seas(id),
  FOREIGN KEY (species_id) REFERENCES species(id)
);
