CREATE DATABASE task_manager;

USE task_manager;

CREATE TABLE teams (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL,
    role ENUM('admin', 'user') DEFAULT 'user',
    team_id INT,
    FOREIGN KEY (team_id) REFERENCES teams(id)
);

CREATE TABLE tickets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status ENUM('open', 'pending', 'closed') DEFAULT 'open',
    priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
    assigned_to_team INT,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    closed_at TIMESTAMP NULL,
    FOREIGN KEY (assigned_to_team) REFERENCES teams(id),
    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Insert teams
INSERT INTO teams (name) VALUES
('OAP'),
('BRM'),
('Monitoring'),
('SAP'),
('Normal Employee');

-- Insert sample users with plain text passwords
INSERT INTO users (username, password, email, role, team_id) VALUES
('Swathi', 'Swathi', 'swathikadali32567@gmail.com', 'admin', NULL),
('Seetha', 'Seetha', 'Seetha@gmail.com', 'user', (SELECT id FROM teams WHERE name = 'OAP'));
select * from users;
update users set password="Swathi" where id=1;
