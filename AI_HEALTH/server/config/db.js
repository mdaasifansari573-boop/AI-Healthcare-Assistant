
const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT || 5432
});

async function connectDB() {
  try {
    const client = await pool.connect();

    console.log("PostgreSQL Connected Successfully!");

    client.release();
  } catch (error) {
    console.error("PostgreSQL Connection Failed:", error.message);
    throw error;
  }
}

module.exports = {
  pool,
  connectDB
};
