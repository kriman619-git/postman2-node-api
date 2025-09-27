// routes/users.js
const express = require('express');
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require('../models/user');

const router = express.Router();

// GET /users → return all users
router.get('/', (req, res) => {
  res.json(getAllUsers());
});

// GET /users/:id → return a single user by ID
router.get('/:id', (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
});

// POST /users → create a new user
router.post('/', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email required' });
  }
  const newUser = createUser({ name, email });
  res.status(201).json(newUser);
});

// PATCH /users/:id → update an existing user
router.patch('/:id', (req, res) => {
  const updated = updateUser(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(updated);
});

// DELETE /users/:id → delete a user
router.delete('/:id', (req, res) => {
  const success = deleteUser(req.params.id);
  if (!success) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.status(204).send(); // no content
});

module.exports = router;
