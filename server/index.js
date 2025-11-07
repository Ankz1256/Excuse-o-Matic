const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const excuseRoutes = require('./routes/excuses');  // Import the routes

const app = express();

// Middleware
app.use(cors());
app.use(express.json());  // Parse incoming JSON requests

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/excuse-o-matic', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log("MongoDB connection error: ", err));

// Routes
app.use('/api/excuses', excuseRoutes);

// Start server
app.listen(5000, () => {
  console.log('Server is running on http://localhost:5000');
});
