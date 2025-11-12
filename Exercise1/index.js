const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/test", (req, res) => {
  res.send("Hello Again World!");
});

app.get("/test2", (req, res) => {
  res.send("....And one more time, World!");
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});