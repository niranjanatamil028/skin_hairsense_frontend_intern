const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send(`
    <style>
      form { background:#eee; padding:20px; width:300px }
    </style>

    <form method="POST">
      <input name="email" placeholder="Email" />
      <button>Submit</button>
    </form>
  `);
});

app.post("/", (req, res) => {
  if (!req.body.email) {
    res.send("Email required");
  } else {
    res.send("Valid Email Stored");
  }
});

app.listen(3000);
