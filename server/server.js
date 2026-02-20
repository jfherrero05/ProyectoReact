const express = require("express");
const cors = require("cors");
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

const tripRoutes = require('./routes/tripRoutes');
const authRoutes = require('./routes/authRoutes');

app.use(cors());
app.use(express.json());

// Routes
app.use('/api', tripRoutes);
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
