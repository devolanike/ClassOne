// console.log("Hello Terminal, I'm using you to run");
// console.log(2 + 3 + 4 + 5);
const express = require("express");
const app = express();
const students = [
  {
    Name: "John",
    Age: "18",
    Grade: "A",
  },
  {
    Name: "Jane",
    Age: "17",
    Grade: "B",
  },
  {
    Name: "Elena",
    Age: "19",
    Grade: "B",
  },
  {
    Name: "Kyla",
    Age: "19",
    Grade: "A",
  },
  {
    Name: "Alexandra",
    Age: "17",
    Grade: "C",
  },
];

app.get("/home", (req, res) => {
  res.send("Welcome Home");
  console.log("Welcome");
});

app.get("/student", (req, res) => {
  res.send(students);
});
const portName = 2000;
app.listen(portName, () => {
  console.log("I am running on port " + portName);
  console.log("I am running on port 3233");
  console.log(students);
});
