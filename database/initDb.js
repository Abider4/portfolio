/**
 * Database tier entry point.
 * Creates the schema from schema.sql, applies seed.sql, and optionally
 * creates an admin user from .env (password stored as a bcrypt hash).
 *
 * Copy .env.example to .env and fill in your MySQL credentials first.
 */
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

async function main() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
  });

  const read = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');
  const dbName = process.env.DB_NAME || 'portfolio_db';

  // schema.sql includes CREATE DATABASE / USE statements for portfolio_db;
  // if a custom DB name is configured, fall back to statement-level creation.
  if (dbName === 'portfolio_db') {
    await conn.query(read('schema.sql'));
  } else {
    await conn.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4`);
    await conn.query(`USE \`${dbName}\``);
    const schema = read('schema.sql')
      .replace(/CREATE DATABASE[^;]+;/, '')
      .replace(/USE [^;]+;/, '');
    await conn.query(schema);
  }

  await conn.query(read('seed.sql'));

  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    const hash = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      parseInt(process.env.BCRYPT_ROUNDS || '10', 10)
    );
    await conn.query(
      `INSERT INTO users (name, email, password_hash, role)
       SELECT * FROM (SELECT 'Admin', ?, ?, 'admin') AS tmp
       WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = ?)`,
      [process.env.ADMIN_EMAIL, hash, process.env.ADMIN_EMAIL]
    );
    console.log('Admin user ensured.');
  }

  console.log(`Database "${dbName}" initialized (schema + seed).`);
  await conn.end();
}

main().catch((err) => {
  console.error('Database initialization failed:', err.message);
  process.exit(1);
});
