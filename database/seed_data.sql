-- ========================================
-- Sample Data for DPRES Database
-- ========================================

USE dpres_db;

-- ========================================
-- Insert Admin User
-- Password: admin123 (BCrypt hashed)
-- ========================================
INSERT INTO users (name, email, password, phone, role) VALUES
('System Admin', 'admin@dpres.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '1234567890', 'ADMIN'),
('John Doe', 'john@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543210', 'USER'),
('Response Authority', 'authority@dpres.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '5555555555', 'AUTHORITY');

-- ========================================
-- Insert Disaster Education Content
-- ========================================
INSERT INTO disaster_education (disaster_type, title, description, overview, causes, prevention_steps, before_guidelines, during_guidelines, after_guidelines, emergency_contacts, video_url, difficulty_level, created_by) VALUES

('FLOOD', 'Flood Preparedness & Response', 'Complete guide to flood safety and preparedness', 
'Floods are one of the most common natural disasters, occurring when water overflows onto normally dry land.', 
'Heavy rainfall, dam failures, storm surges, rapid snowmelt', 
'Build on elevated ground, Install check valves, Create drainage systems, Maintain gutters and drains',
'Prepare emergency kit, Know evacuation routes, Move valuables to higher floors, Turn off utilities if instructed',
'Move to higher ground immediately, Avoid walking/driving through flood water, Stay informed via radio',
'Return home only when authorities say safe, Document damage for insurance, Clean and disinfect everything',
'Emergency: 911, Red Cross: 1-800-RED-CROSS, Local Emergency: 100',
'https://www.youtube.com/watch?v=flood-safety', 'BEGINNER', 1),

('EARTHQUAKE', 'Earthquake Safety Measures', 'Learn how to stay safe during and after an earthquake',
'Earthquakes are sudden ground movements caused by shifting tectonic plates beneath Earth surface.',
'Tectonic plate movements, volcanic activity, human-induced activities',
'Secure heavy furniture, Identify safe spots (under tables), Practice drop-cover-hold drills',
'Create emergency plan, Secure water heater, Store emergency supplies, Know how to shut off utilities',
'DROP, COVER, HOLD ON, Stay away from windows, Do not use elevators',
'Check for injuries, Inspect home for damage, Be prepared for aftershocks, Listen to emergency broadcasts',
'Emergency: 911, Seismic Info: 1-800-QUAKE, Rescue: 108',
'https://www.youtube.com/watch?v=earthquake-safety', 'INTERMEDIATE', 1),

('CYCLONE', 'Cyclone Preparedness Guide', 'Essential information about cyclone safety',
'Cyclones are violent storms with strong rotating winds and heavy rainfall.',
'Warm ocean waters, atmospheric conditions, low pressure systems',
'Install storm shutters, Reinforce roof, Trim trees near home, Clear gutters',
'Stock emergency supplies, Charge devices, Secure outdoor items, Know evacuation routes',
'Stay indoors, Keep away from windows, Listen to weather updates, Do not go outside during eye of storm',
'Wait for all-clear signal, Check for damage, Be cautious of debris, Report downed power lines',
'Emergency: 911, Weather Info: 1555, Cyclone Warning: 1800-180-1551',
'https://www.youtube.com/watch?v=cyclone-safety', 'BEGINNER', 1),

('FIRE', 'Fire Safety & Prevention', 'Fire emergency preparedness and response strategies',
'Fires can spread rapidly and cause devastating damage to property and life.',
'Electrical faults, cooking accidents, heating equipment, arson, lightning',
'Install smoke detectors, Keep fire extinguishers, Practice escape plans, Maintain electrical systems',
'Test smoke alarms, Create escape plan, Keep emergency numbers handy, Clear escape routes',
'Get out immediately, Stay low under smoke, Never use elevators, Call 911 from safe location',
'Do not re-enter until cleared, Document damage, Contact insurance, Seek medical attention for smoke inhalation',
'Fire Emergency: 101, Ambulance: 102, Disaster Management: 108',
'https://www.youtube.com/watch?v=fire-safety', 'BEGINNER', 1),

('PANDEMIC', 'Pandemic Preparedness & Health Safety', 'Guidelines for disease outbreak preparedness',
'Pandemics are global disease outbreaks that affect large populations.',
'Infectious diseases, poor hygiene, international travel, lack of immunity',
'Maintain hygiene, Get vaccinated, Build immunity, Stock essential medicines',
'Create quarantine plan, Stock food and water, Have medical supplies, Stay informed',
'Follow health guidelines, Practice social distancing, Wear masks, Wash hands frequently',
'Monitor health, Seek medical help if needed, Follow recovery guidelines, Support community',
'Health Helpline: 1075, Ambulance: 108, COVID Helpline: 1800-180-1104',
'https://www.youtube.com/watch?v=pandemic-safety', 'INTERMEDIATE', 1);

-- ========================================
-- Insert Quiz Questions
-- ========================================

-- Flood Quiz
INSERT INTO quiz (disaster_id, question, option1, option2, option3, option4, correct_answer, explanation, difficulty) VALUES
(1, 'What should you do first when you receive a flood warning?', 'Take photos of your home', 'Move to higher ground', 'Call your friends', 'Start cooking', '2', 'Moving to higher ground ensures your safety first.', 'EASY'),
(1, 'Is it safe to drive through flood water?', 'Yes, if the car is big', 'No, never', 'Only during daytime', 'Yes, if water is shallow', '2', 'Just 6 inches of water can cause you to lose control of your vehicle.', 'MEDIUM'),
(1, 'How many days of emergency supplies should you have?', '1 day', '3 days', '1 week', '1 month', '2', 'Experts recommend at least 3 days of food and water supplies.', 'EASY');

-- Earthquake Quiz
INSERT INTO quiz (disaster_id, question, option1, option2, option3, option4, correct_answer, explanation, difficulty) VALUES
(2, 'What is the first thing to do during an earthquake?', 'Run outside', 'Drop, Cover, Hold On', 'Call 911', 'Take a video', '2', 'Drop, Cover, Hold On is the recommended safety procedure.', 'EASY'),
(2, 'Should you use elevators during an earthquake?', 'Yes', 'No', 'Only if on high floors', 'Only going down', '2', 'Never use elevators during earthquakes as they may malfunction.', 'EASY'),
(2, 'Where is the safest place indoors during an earthquake?', 'Near windows', 'Under a sturdy table', 'In a doorway', 'On the balcony', '2', 'Under a sturdy table provides protection from falling objects.', 'MEDIUM');

-- Cyclone Quiz
INSERT INTO quiz (disaster_id, question, option1, option2, option3, option4, correct_answer, explanation, difficulty) VALUES
(3, 'What does the "eye" of a cyclone mean?', 'The most dangerous part', 'A calm center with no wind', 'The starting point', 'The end of cyclone', '2', 'The eye is a calm area in the center, but the storm continues.', 'MEDIUM'),
(3, 'Should you go outside during the eye of a cyclone?', 'Yes, it is safe', 'No, stay indoors', 'Only for emergencies', 'Yes, to check damage', '2', 'The other side of the cyclone will hit soon after the eye passes.', 'HARD'),
(3, 'What wind speed classifies a storm as a cyclone?', '39 mph', '74 mph', '100 mph', '120 mph', '2', 'Sustained winds of 74 mph or higher classify a storm as a cyclone.', 'HARD');

-- Fire Quiz
INSERT INTO quiz (disaster_id, question, option1, option2, option3, option4, correct_answer, explanation, difficulty) VALUES
(4, 'If your clothes catch fire, what should you do?', 'Run', 'Stop, Drop, and Roll', 'Jump in water', 'Call for help', '2', 'Stop, Drop, and Roll smothers the flames effectively.', 'EASY'),
(4, 'How often should you test smoke alarms?', 'Once a year', 'Every 6 months', 'Every month', 'Every week', '3', 'Monthly testing ensures smoke alarms are functioning properly.', 'MEDIUM'),
(4, 'What type of fire extinguisher is best for kitchen fires?', 'Water', 'Class K', 'Foam', 'CO2', '2', 'Class K extinguishers are designed for kitchen grease fires.', 'HARD');

-- Pandemic Quiz
INSERT INTO quiz (disaster_id, question, option1, option2, option3, option4, correct_answer, explanation, difficulty) VALUES
(5, 'What is the minimum handwashing duration recommended?', '5 seconds', '10 seconds', '20 seconds', '1 minute', '3', 'CDC recommends washing hands for at least 20 seconds.', 'EASY'),
(5, 'What does "quarantine" mean?', 'Going on vacation', 'Separating people who were exposed', 'Getting vaccinated', 'Wearing a mask', '2', 'Quarantine separates potentially exposed people to prevent spread.', 'MEDIUM'),
(5, 'Which vitamin helps boost immunity?', 'Vitamin A', 'Vitamin B', 'Vitamin C', 'Vitamin E', '3', 'Vitamin C is known to boost the immune system.', 'EASY');

-- ========================================
-- Insert Emergency Contacts
-- ========================================
INSERT INTO emergency_contacts (category, name, phone, email, address, location) VALUES
('HOSPITAL', 'City General Hospital', '1234567890', 'info@cityhospital.com', '123 Main Street', 'Downtown'),
('HOSPITAL', 'Emergency Medical Center', '1234567891', 'emergency@emc.com', '456 Health Avenue', 'North District'),
('POLICE', 'Central Police Station', '100', 'police@city.gov', '789 Law Road', 'Central'),
('FIRE', 'Fire Department HQ', '101', 'fire@city.gov', '321 Fire Lane', 'West Zone'),
('RELIEF', 'Red Cross Relief Camp', '1800180180', 'relief@redcross.org', 'Community Center, Park Street', 'South Area'),
('DISASTER', 'Disaster Management Office', '108', 'dm@gov.in', 'Government Building, Central Avenue', 'Administrative Area');

-- ========================================
-- Insert Sample Risk Data
-- ========================================
INSERT INTO risk_data (location, latitude, longitude, rainfall, temperature, humidity, wind_speed, water_level, disaster_type, predicted_risk, risk_percentage, confidence_score, prediction_model) VALUES
('Downtown', 12.9716, 77.5946, 150.5, 28.5, 85.0, 45.0, 5.2, 'FLOOD', 'HIGH', 87.50, 92.30, 'RandomForest_v1'),
('North District', 12.9800, 77.6000, 50.2, 32.0, 60.0, 15.0, 2.1, 'FLOOD', 'LOW', 25.00, 88.50, 'RandomForest_v1'),
('West Zone', 12.9650, 77.5800, 0.0, 45.0, 30.0, 5.0, 0.0, 'FIRE', 'MEDIUM', 55.00, 85.70, 'RandomForest_v1');

-- ========================================
-- Insert Sample Alert
-- ========================================
INSERT INTO alerts (disaster_type, risk_level, title, message, location, latitude, longitude, sent_by, affected_users) VALUES
('FLOOD', 'HIGH', 'Severe Flood Warning', 'Heavy rainfall expected. Please evacuate low-lying areas immediately.', 'Downtown', 12.9716, 77.5946, 1, 150);

-- ========================================
-- END OF SEED DATA
-- ========================================
