const express = require("express");
const router = express.Router();

const { users, getNextId } = require("../data/users");
const {
  userValidationRules,
  idValidationRule,
  validate,
} = require("../middleware/validators");

// GET /users - list all users
router.get("/", (req, res) => {
  res.status(200).json(users);
});

// GET /users/:id - get a single user
router.get("/:id", idValidationRule, validate, (req, res) => {
  const id = parseInt(req.params.id, 10);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ error: `User with id ${id} not found` });
  }

  res.status(200).json(user);
});

// POST /users - create a new user
router.post("/", userValidationRules, validate, (req, res) => {
  const { name, email, age } = req.body;

  const emailTaken = users.some(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
  if (emailTaken) {
    return res.status(409).json({ error: "A user with that email already exists" });
  }

  const newUser = {
    id: getNextId(),
    name,
    email,
    age: age !== undefined ? age : null,
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT /users/:id - update an existing user
router.put(
  "/:id",
  idValidationRule,
  userValidationRules,
  validate,
  (req, res) => {
    const id = parseInt(req.params.id, 10);
    const user = users.find((u) => u.id === id);

    if (!user) {
      return res.status(404).json({ error: `User with id ${id} not found` });
    }

    const { name, email, age } = req.body;
    user.name = name;
    user.email = email;
    user.age = age !== undefined ? age : user.age;

    res.status(200).json(user);
  }
);

// DELETE /users/:id - remove a user
router.delete("/:id", idValidationRule, validate, (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `User with id ${id} not found` });
  }

  const [deletedUser] = users.splice(index, 1);
  res.status(200).json({ message: "User deleted", user: deletedUser });
});

module.exports = router;
