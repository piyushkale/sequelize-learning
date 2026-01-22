const express = require("express");
const db = require("./utils/db-connection");
const studentModel = require("./models/studentsModel");

const app = express();

app.get("/", (req, res) => {
  res.send("<h1>Hello world</h1>");
});

db.sync()
  .then(() => {
    console.log("All models attached to db are synced");
  })
  .catch((err) => {
    console.log(err);
  });

app.listen(3000, (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("Server is running");
});
