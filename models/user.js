// models/user.js
const { v4: uuidv4 } = require('uuid'); // for unique IDs

// In-memory array to store users
let users = [];

// Get all users
function getAllUsers() {
  return users;
}

// Get a single user by ID
function getUserById(id) {
  return users.find(user => user.id === id);
}

// Create a new user
function createUser(data) {
  const newUser = {
    id: uuidv4(),           // generate unique ID
    name: data.name || "",
    email: data.email || ""
  };
  users.push(newUser);
  return newUser;
}

// Update a user
function updateUser(id, updates) {
  const user = getUserById(id);
  if (!user) return null;

  if (updates.name !== undefined) user.name = updates.name;
  if (updates.email !== undefined) user.email = updates.email;

  return user;
}

// Delete a user
function deleteUser(id) {
  const index = users.findIndex(user => user.id === id);
  if (index === -1) return false;

  users.splice(index, 1); // remove user from array
  return true;
}

// Export functions for use in routes
module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
