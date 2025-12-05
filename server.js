const express = require("express");
const app = express();

app.use(express.json());


let users = [];
let id = 1;

app.post("/users", (req, res) => {
  const { name, email, age } = req.body;

  const user = {
    id: id++,
    name,
    email,
    age
  };

  users.push(user);
  res.status(201).json(user);
});


app.get("/users", (req, res) => {
  res.json(users);
});


app.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));

  if (!user) return res.status(404).json({ message: "User not found" });

  res.json(user);
});


app.put("/users/:id", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));

  if (!user) return res.status(404).json({ message: "User not found" });

  const { name, email, age } = req.body;

  user.name = name;
  user.email = email;
  user.age = age;

  res.json(user);
});

app.delete("/users/:id", (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id));

  if (index === -1)
    return res.status(404).json({ message: "User not found" });

  const deletedUser = users.splice(index, 1);
  res.json(deletedUser[0]);
});


app.listen(3000, () => {
  console.log("User CRUD API running at http://localhost:3000");
});
