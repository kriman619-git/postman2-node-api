// index.js
const express = require('express');
const usersRouter = require('./routes/users'); // import users routes

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// Mount the users router on /users
app.use('/users', usersRouter);

// Test route for root URL
app.get('/', (req, res) => {
  res.json({ message: 'API is running!' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
