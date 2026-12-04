-- Portfolio database schema (three-tier: data tier)
-- Run with: npm run init  (from the database folder)

CREATE DATABASE IF NOT EXISTS portfolio_db CHARACTER SET utf8mb4;
USE portfolio_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(150) NOT NULL UNIQUE,
  title VARCHAR(150) NOT NULL,
  category VARCHAR(100) NOT NULL,
  status ENUM('completed', 'in_progress', 'proposed') NOT NULL DEFAULT 'in_progress',
  short_description VARCHAR(300) NOT NULL,
  problem TEXT,
  objectives TEXT,               -- JSON array
  features TEXT,                 -- JSON array
  technologies TEXT,             -- JSON array
  my_contribution TEXT,
  github_url VARCHAR(255) DEFAULT NULL,
  demo_url VARCHAR(255) DEFAULT NULL,
  image VARCHAR(255) DEFAULT NULL,
  screenshots TEXT,              -- JSON array
  sort_order INT NOT NULL DEFAULT 0,
  visible TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  is_read TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS site_profile (
  id TINYINT PRIMARY KEY DEFAULT 1,
  name VARCHAR(100) NOT NULL,
  title VARCHAR(200) NOT NULL,
  intro VARCHAR(300) DEFAULT NULL,
  about TEXT,
  email VARCHAR(255) DEFAULT NULL,
  phone VARCHAR(30) DEFAULT NULL,
  location VARCHAR(100) DEFAULT NULL,
  github_url VARCHAR(255) DEFAULT NULL,
  linkedin_url VARCHAR(255) DEFAULT NULL,
  cv_file VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
