const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "hemitasudan",
  database: "studentdb",
  port: 3307, // or 3306 (match installer)
});

db.connect((err) => {
  if (err) {
    console.error("MySQL connection failed ❌", err.message);
    process.exit(1);
  }
  console.log("MySQL Connected ✅");
});

module.exports = db;
