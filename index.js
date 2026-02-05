//const express = require("express");

import express from "express";

const app = express();
const port = 3000;

app.set('view engine', 'hbs');
app.set('views', "src/views");

app.use("/styles", express.static("src/styles"));

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

app.get("/home", (req, res) => {
  res.render("index");
});

app.get("/contact", (req, res) => {
  res.render("contact-page");
});

app.get("/myProject", (req, res) => {
  res.render("myProject");
});