const express = require("express");
const app = express();

app.use(express.json());

let users = [];

app.post("/register", (req, res) => {
  users.push(req.body);
  res.send("User Registered");
});

app.post("/login", (req, res) => {
  const user = users.find(u => u.email === req.body.email);
  res.send(user ? "Login Success" : "Invalid");
});

app.listen(3000);
