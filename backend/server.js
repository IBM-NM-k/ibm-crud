const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 2000;

app.use(cors());
app.use(bodyParser.json());

let students = [];
let idCounter = 1;

// CREATE
app.post("/students", (req, res) => {
  const student = {
    id: idCounter++,
    name: req.body.name,
    age: req.body.age,
    course: req.body.course
  };
  students.push(student);
  res.status(201).json(student);
});

// READ
app.get("/students", (req, res) => {
  res.json(students);
});

// UPDATE
app.put("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  student.name = req.body.name;
  student.age = req.body.age;
  student.course = req.body.course;

  res.json(student);
});

// DELETE
app.delete("/students/:id", (req, res) => {
  students = students.filter(s => s.id !== parseInt(req.params.id));
  res.json({ message: "Student deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
