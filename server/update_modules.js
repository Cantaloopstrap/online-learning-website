import dotenv from 'dotenv';
import fs from 'fs';
import mysql from 'mysql2/promise';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Get current file directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config();

async function updateModules() {
  // Create connection pool
  const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  });

  try {
    // Execute update queries directly
    await pool.execute("UPDATE modules SET file_path = '/files/module1.pdf' WHERE id = 1");
    await pool.execute("UPDATE modules SET file_path = '/files/module2.pdf' WHERE id = 2");
    await pool.execute("UPDATE modules SET file_path = '/files/module3.pdf' WHERE id = 3");

    console.log('All modules updated successfully');
  } catch (err) {
    console.error('Error updating modules:', err);
  } finally {
    await pool.end();
  }
}

updateModules();