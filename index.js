require('dotenv').config();
const express = require('express');
const { sequelize } = require('./config/database');
const userRoutes = require('./routes/userRoutes');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/v1/users', userRoutes);

// Basic Health-check Route
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Express server with Bun is running!',
    timestamp: new Date().toISOString()
  });
});

// Sync Database and Start Server
const startServer = async () => {
  try {
    await sequelize.sync(); // Sync models with database
    console.log('Database synced successfully');
    
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Failed to sync database or start server:', error);
  }
};

startServer();