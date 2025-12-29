const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send(`
    <h2>User Form</h2>
    <form method="POST" action="/submit">
      <input type="text" name="name" placeholder="Enter Name" required />
      <button type="submit">Submit</button>
    </form>
  `);
});

app.post("/submit", (req, res) => {
  res.send(`<h3>Hello ${req.body.name}</h3>`);
});

app.listen(3000, () => console.log("Task 1 running"));
