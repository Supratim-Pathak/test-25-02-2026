import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "127.0.0.1",
  user: "root",
  password: "your_root_password",
  database: "Test",
  port: 3306,

  waitForConnections: true,
  connectionLimit: 10,   // max simultaneous connections
  queueLimit: 0
});

console.log("✅ MySQL Pool Created");

export default pool;