INSERT IGNORE INTO stations (code, name) VALUES
('NDLS', 'New Delhi'),
('MUM', 'Mumbai Central'),
('PUNE', 'Pune Junction'),
('MAS', 'Chennai Central'),
('SBC', 'Bengaluru City Junction'),
('KOAA', 'Kolkata Howrah'),
('CNB', 'Kanpur Central'),
('BPL', 'Bhopal Junction'),
('JHS', 'Jhansi Junction'),
('AGC', 'Agra Cantt'),
('GWL', 'Gwalior Junction'),
('HYB', 'Hyderabad Deccan'),
('ADI', 'Ahmedabad Junction'),
('JP', 'Jaipur Junction'),
('LKO', 'Lucknow Charbagh');

INSERT IGNORE INTO trains (number, name) VALUES
('12951', 'Mumbai Rajdhani Express'),
('12001', 'Shatabdi Express'),
('12155', 'Punjab Mail'),
('11007', 'Deccan Express'),
('12609', 'Bangalore Mail'),
('12301', 'Howrah Rajdhani'),
('12029', 'Shatabdi Express'),
('12701', 'Godavari Express'),
('12953', 'August Kranti Rajdhani'),
('12009', 'Shatabdi Express');

INSERT IGNORE INTO train_routes (train_id, station_id, seq, arrival_time, departure_time, day_offset) VALUES
(1, 1, 1, NULL, '16:55', 0),    -- NDLS departure
(1, 7, 2, '21:35', '21:40', 0), -- CNB
(1, 9, 3, '00:50', '00:55', 1), -- JHS
(1, 2, 4, '08:45', NULL, 1);    -- MUM arrival

INSERT IGNORE INTO train_routes (train_id, station_id, seq, arrival_time, departure_time, day_offset) VALUES
(4, 2, 1, NULL, '07:15', 0),    -- MUM departure
(4, 3, 2, '10:45', NULL, 0);    -- PUNE arrival

INSERT IGNORE INTO train_routes (train_id, station_id, seq, arrival_time, departure_time, day_offset) VALUES
(5, 4, 1, NULL, '22:30', 0),    -- MAS departure
(5, 5, 2, '06:15', NULL, 1);    -- SBC arrival

INSERT IGNORE INTO train_routes (train_id, station_id, seq, arrival_time, departure_time, day_offset) VALUES
(6, 6, 1, NULL, '17:05', 0),    -- KOAA departure
(6, 15, 2, '23:30', '23:35', 0), -- LKO
(6, 7, 3, '03:15', '03:20', 1), -- CNB
(6, 1, 4, '09:35', NULL, 1);    -- NDLS arrival

INSERT IGNORE INTO train_routes (train_id, station_id, seq, arrival_time, departure_time, day_offset) VALUES
(2, 1, 1, NULL, '06:00', 0),    -- NDLS departure
(2, 7, 2, '11:30', '11:35', 0), -- CNB
(2, 8, 3, '15:45', NULL, 0),    -- BPL arrival

(3, 1, 1, NULL, '21:40', 0),    -- NDLS departure
(3, 10, 2, '02:15', '02:20', 1), -- AGC
(3, 14, 3, '07:30', NULL, 1),  

(7, 5, 1, NULL, '14:30', 0),   
(7, 11, 2, '22:45', NULL, 0),  
(8, 11, 1, NULL, '13:20', 0),  
(8, 4, 2, '21:10', NULL, 0);    

INSERT IGNORE INTO pnrs (pnr, train_id, from_station_id, to_station_id, journey_date, status, coach, seat) VALUES
('1234567890', 1, 1, 2, '2026-01-20', 'Confirmed', 'B1', '45'),
('2345678901', 4, 2, 3, '2026-01-21', 'Waiting', 'S3', '12'),
('3456789012', 5, 4, 5, '2026-01-22', 'Confirmed', 'A2', '08'),
('4567890123', 6, 6, 1, '2026-01-23', 'RAC', 'B4', 'RAC5');

INSERT IGNORE INTO live_status (train_id, status_date, last_update, status, delay_minutes, last_station_id, eta_next) VALUES
(1, '2026-01-20', '2026-01-20 18:30:00', 'On Time', 0, 7, '21:35'),
(4, '2026-01-21', '2026-01-21 08:45:00', 'Delayed', 15, 2, '10:45'),
(5, '2026-01-22', '2026-01-22 23:45:00', 'On Time', 0, 4, '06:15'),
(6, '2026-01-23', '2026-01-23 19:20:00', 'Delayed', 30, 6, '23:30');