-- Seed data (safe to run multiple times)
USE portfolio_db;

INSERT IGNORE INTO site_profile (id, name, title, intro, about, email, phone, location, github_url, linkedin_url, cv_file)
VALUES (1,
  'Abider Mifta',
  'Software Engineer | Full-Stack Web Developer',
  'I build modern web applications, backend systems, and practical software solutions.',
  'I''m Abider Mifta, a Software Engineering student and developer from Bishoftu, Ethiopia. My journey in software development has involved academic learning, independent practice, and practical development experience. I work across frontend and backend development, building responsive interfaces, REST APIs, and database-driven applications. Through my studies and internship experience, I have gained practical exposure to application development, backend integration, database design, and software engineering principles. I''m continuously developing my technical abilities and interested in building reliable software that solves real-world problems.',
  'amabidermifta@gmail.com',
  '+251969304204',
  'Bishoftu, Ethiopia',
  'https://github.com/Abider4',
  NULL,
  'cv.pdf');

-- Project 1: HRMS (collaborative internship project, honest about scope)
INSERT INTO projects (slug, title, category, status, short_description, problem, objectives, features, technologies, my_contribution, github_url, demo_url, image, screenshots, sort_order, visible)
SELECT * FROM (SELECT
  'hr-management-system',
  'HR Management System (HRMS)',
  'Enterprise Web Application',
  'in_progress',
  'An enterprise HR management system involving employee management, leave management, and integrated HR services. Developed as part of a collaborative internship project.',
  'Mesob One Step Center needed a unified system to manage employee records, leave requests, and HR services that were previously handled through scattered manual processes.',
  JSON_ARRAY('Support day-to-day HR operations in one system', 'Provide role-appropriate access to HR data', 'Keep employee and leave records consistent and auditable'),
  JSON_ARRAY('Employee management', 'Leave management', 'HR services dashboard', 'Employee registration-related features', 'REST API integration'),
  JSON_ARRAY('React', 'Node.js', 'Express.js', 'MySQL', 'REST APIs'),
  'As a software development intern I worked on frontend dashboard screens, backend API integration, leave management and employee registration-related features, and database interaction with SQL structures, collaborating with the development team on system integration. The system was a team effort; I did not build the whole application independently.',
  NULL, NULL, '/assets/img/portfolio/bg_3.jpg', JSON_ARRAY(),
  1, 1) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'hr-management-system');

-- Project 2: Timetabling (academic project, honestly in progress)
INSERT INTO projects (slug, title, category, status, short_description, problem, objectives, features, technologies, my_contribution, github_url, demo_url, image, screenshots, sort_order, visible)
SELECT * FROM (SELECT
  'academic-timetabling-system',
  'Academic Timetabling & Resource Optimization System',
  'Academic / Software Engineering Project',
  'in_progress',
  'A web-based academic scheduling system designed to coordinate courses, lecturers, student groups, classrooms, and laboratories while managing scheduling conflicts and unexpected disruptions. Under development.',
  'Academic institutions struggle to build conflict-free timetables that use classrooms, laboratories, and lecturer availability efficiently, and disruptions force costly manual rescheduling.',
  JSON_ARRAY('Coordinate courses, lecturers, groups, and rooms in one model', 'Detect and help resolve scheduling conflicts', 'Handle unexpected disruptions with targeted rescheduling'),
  JSON_ARRAY('Course scheduling', 'Lecturer availability management', 'Classroom and laboratory allocation', 'Conflict detection', 'Disruption management'),
  JSON_ARRAY('React', 'Node.js', 'Express.js', 'MySQL'),
  'Designing and developing the system as a software engineering project.',
  NULL, NULL, NULL, JSON_ARRAY(),
  2, 1) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'academic-timetabling-system');

-- Project 3: Portfolio platform (this very site — fully real)
INSERT INTO projects (slug, title, category, status, short_description, problem, objectives, features, technologies, my_contribution, github_url, demo_url, image, screenshots, sort_order, visible)
SELECT * FROM (SELECT
  'portfolio-platform',
  'Portfolio Platform (this site)',
  'Full-Stack Web Application',
  'completed',
  'A three-tier portfolio application with a React frontend, a layered Express API, bcrypt authentication, a JWT-protected admin dashboard, and a MySQL data tier.',
  'I wanted a portfolio that demonstrates a real full-stack architecture instead of a static page, with content managed from a database and an admin dashboard.',
  JSON_ARRAY('Clean three-tier architecture', 'Database-driven project content', 'Secure admin area'),
  JSON_ARRAY('Project CRUD from the admin dashboard', 'Contact messages stored in MySQL', 'Screenshot uploads', 'JWT admin authentication', 'Dynamic sitemap'),
  JSON_ARRAY('React', 'Vite', 'Node.js', 'Express.js', 'MySQL', 'bcrypt', 'JWT'),
  'Designed and implemented the entire application: frontend, backend layers, database schema, and admin dashboard.',
  NULL, NULL, '/assets/img/abider.jpeg', JSON_ARRAY(),
  3, 1) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'portfolio-platform');
