const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: "admin",
  password: "password123",
  database: "tododb"
});

db.connect(err => {
  if (err) {
    console.error("DB Connection Failed");
  } else {
    console.log("Connected to MySQL");
  }
});

app.post("/add", (req, res) => {
  const { task } = req.body;
  db.query("INSERT INTO todos (task) VALUES (?)", [task], (err) => {
    if (err) return res.status(500).send(err);
    res.send("Task Added");
  });
});

app.get("/list", (req, res) => {
  db.query("SELECT * FROM todos", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

app.listen(5000, () => console.log("Backend running on port 5000"));
