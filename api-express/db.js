// ============================================================
//  db.js  ->  LA CONEXION A MYSQL (NO CAMBIA LA ESTRUCTURA)
//  Crea un "pool": un conjunto de conexiones listas para usar.
//  Tus endpoints lo importan asi:
//
//      const pool = require("./db");
//      const [filas] = await pool.query("SELECT * FROM productos");
//
//  Los datos de conexion se leen de variables de entorno.
//  En Railway los pone el servicio de MySQL automaticamente
//  cuando referencias sus variables. En local, copialas de tu
//  MySQL de Railway a un archivo .env o a tu terminal.
//  NUNCA escribas la contrasena directo en el codigo.
// ============================================================

const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 5
});

module.exports = pool;
