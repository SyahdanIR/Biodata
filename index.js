//const express = require("express");

import express from "express";

const app = express();
const port = 3000;

app.set('view engine', 'hbs');
app.set('views', "src/views");

app.use("/styles", express.static("src/styles"));
app.use(express.urlencoded({ extended: false }));

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

app.get("/home", home);
app.get("/contact", contact); // get = menampilkan data
app.post("/contact", handleContact); // post = handle submit datanya
app.get("/myProject", myProject);
app.post("/project/delete/:id", deleteProject); // delete project

function home(req, res) {
  res.render("index");
}

function contact(req, res) {
  res.render("contact-page");
}

// buat penyimpanan sementara
let projects = []; //taampung data user

projects.push({
  id: 1,
  projectName: "Project 1",
  startDate: "2023-01-01",
  endDate: "2023-01-31",
  description: "Project 1 Description",
  //technologies: ["Node JS", "React JS", "Type Script"],
  //formFile: "formFile",
});

function handleContact(req, res) {
  console.log(req.body);

  let { projectName, startDate, endDate, description } = req.body;

  let project = {
    id: Date.now(),
    projectName,
    startDate,
    endDate,
    description,
    // technologies: req.body.technologies,
    // formFile: req.body.formFile,
  };
  projects.push(project);
  res.redirect("/myProject");
}
function myProject(req, res) {
  res.render("myProject", { projects });
}
function deleteProject(req, res) {
  const id = Number(req.params.id);
  projects = projects.filter((project) => project.id !== id);

  res.redirect("/myProject");
}
