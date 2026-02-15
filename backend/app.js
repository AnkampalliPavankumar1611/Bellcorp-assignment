const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = new sqlite3.Database("./database.db");



db.run(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE,
  password TEXT
)
`);

db.run(`
CREATE TABLE IF NOT EXISTS transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER,
  title TEXT,
  amount REAL,
  category TEXT,
  date TEXT,
  notes TEXT
)
`);


app.post("/register", (req, res) => {
  const { email, password } = req.body;

  db.run(
    "INSERT INTO users (email, password) VALUES (?, ?)",
    [email, password],
    function (err) {
      if (err) {
        return res.status(400).json({ error: err.message });
      }
      res.json({ userId: this.lastID });
    }
  );
});


app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.get(
    "SELECT * FROM users WHERE email=? AND password=?",
    [email, password],
    (err, user) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (!user) {
        return res.status(401).json({ error: "Invalid login" });
      }
      res.json(user);
    }
  );
});


app.post("/transactions", (req, res) => {
  const { userId, title, amount, category, date, notes } = req.body;

  db.run(
    `
    INSERT INTO transactions 
    (userId, title, amount, category, date, notes)
    VALUES (?, ?, ?, ?, ?, ?)
    `,
    [userId, title, amount, category, date, notes],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ id: this.lastID });
    }
  );
});


app.get("/transactions/:userId", (req, res) => {
  db.all(
    "SELECT * FROM transactions WHERE userId=? ORDER BY date DESC",
    [req.params.userId],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(rows);
    }
  );
});


app.delete("/transactions/:id", (req, res) => {
  db.run(
    "DELETE FROM transactions WHERE id=?",
    [req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ success: true });
    }
  );
});


app.listen(5000, () => {
  console.log("Backend running on port 5000");
});