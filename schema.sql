CREATE TABLE IF NOT EXISTS stations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(10) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS trains (
  id INT AUTO_INCREMENT PRIMARY KEY,
  number VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS train_routes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  train_id INT NOT NULL,
  station_id INT NOT NULL,
  seq INT NOT NULL,
  arrival_time TIME,
  departure_time TIME,
  day_offset INT DEFAULT 0,
  FOREIGN KEY (train_id) REFERENCES trains(id),
  FOREIGN KEY (station_id) REFERENCES stations(id)
);

CREATE TABLE IF NOT EXISTS live_status (
  id INT AUTO_INCREMENT PRIMARY KEY,
  train_id INT NOT NULL,
  status_date DATE NOT NULL,
  last_update DATETIME,
  status VARCHAR(50),
  delay_minutes INT,
  last_station_id INT,
  eta_next TIME,
  FOREIGN KEY (train_id) REFERENCES trains(id),
  FOREIGN KEY (last_station_id) REFERENCES stations(id)
);

CREATE TABLE IF NOT EXISTS pnrs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pnr VARCHAR(20) UNIQUE NOT NULL,
  train_id INT NOT NULL,
  from_station_id INT NOT NULL,
  to_station_id INT NOT NULL,
  journey_date DATE NOT NULL,
  status VARCHAR(50),
  coach VARCHAR(10),
  seat VARCHAR(10),
  FOREIGN KEY (train_id) REFERENCES trains(id),
  FOREIGN KEY (from_station_id) REFERENCES stations(id),
  FOREIGN KEY (to_station_id) REFERENCES stations(id)
);