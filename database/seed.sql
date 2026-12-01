-- Seed data (safe to run multiple times)
USE portfolio_db;

INSERT INTO portfolio_items (title, category, image, link)
SELECT * FROM (SELECT 'App 1', 'app', '/assets/img/portfolio/bg_3.jpg', NULL) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM portfolio_items);
