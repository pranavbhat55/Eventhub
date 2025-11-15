import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config(); // IMPORTANT: loads .env variables

export const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS || "",  // empty password for XAMPP
  database: process.env.DB_NAME,
});
