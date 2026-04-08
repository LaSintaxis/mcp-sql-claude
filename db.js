import sql from "mssql";
import dotenv from "dotenv";

dotenv.config({ path: "C:/mcp-sql/.env" });

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

export async function getConnection() {
  return await sql.connect(config);
}