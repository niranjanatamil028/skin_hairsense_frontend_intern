const express = require("express");
const app = express();

app.use(express.json());

let users = [];

app.post("/users", (req, res) => {
  users.push(req.body);
  res.send(users);
});

app.get("/users", (req, res) => {
  res.send(users);
});

app.listen(3000);
