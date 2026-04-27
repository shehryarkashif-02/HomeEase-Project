// Load environment variables from .env file
require('dotenv').config();

// Import salary scheduler (custom utility)
require("./utils/salaryScheduler");  // Salary scheduler as per your existing code

// Import necessary modules
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const http = require('http');  // Needed for Socket.io integration
const socketIo = require('socket.io');  // Socket.io for real-time notifications
const pool = require("./config/db");  // MySQL connection pool (mysql2/promise)

// Initialize the Express app
const app = express();
const server = http.createServer(app);  // Create HTTP server for socket.io
const io = socketIo(server);  // Initialize Socket.io

// Middleware Setup
app.use(helmet());  // Adds security-related HTTP headers
app.use(cors());  // Enables Cross-Origin Request Sharing (CORS)
app.use(express.json());  // Parses incoming JSON requests
app.use(morgan("dev"));  // Logs HTTP requests in development format

// Test DB connection (mysql2/promise)
pool.getConnection()
  .then(connection => {
    console.log("✅ MySQL connected");
    connection.release();  // Release the connection back to the pool
  })
  .catch(err => console.error("❌ DB connection error:", err.message));

// Basic route for testing
app.get("/", (req, res) => {
  res.send("✅ HomeEase backend is running!");
});

// Import Routes
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

const serviceRoutes = require("./routes/serviceRoutes");
app.use("/api/services", serviceRoutes);

const jobRoutes = require('./routes/jobsRoutes');
app.use('/api/jobs', jobRoutes);

const bookingRoutes = require("./routes/bookingsRoutes");
app.use("/api/bookings", bookingRoutes);

const feedbackRoutes = require("./routes/feedbackRoutes");
app.use("/api/feedback", feedbackRoutes);

const waitingRoutes = require("./routes/waitingRoutes");
app.use("/api/waiting-list", waitingRoutes);

const notificationRoutes = require("./routes/notificationRoutes");
app.use("/api/notifications", notificationRoutes);

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const paymentRoutes = require("./routes/paymentRoutes");
app.use("/api/payments", paymentRoutes);

const adminRoutes = require("./routes/adminRoutes");
app.use("/api/admin", adminRoutes);

const attendanceRoutes = require("./routes/attendanceRoutes");
app.use("/api/attendance", attendanceRoutes);

// Real-time notifications with Socket.io
io.on('connection', (socket) => {
  console.log('A user connected');

  // Send a welcome message when a user connects
  socket.emit('welcome', { message: 'Welcome to HomeEase notifications!' });

  // Listen for 'newJobPosted' event and broadcast to all connected clients
  socket.on('newJobPosted', (data) => {
    console.log('New job posted: ', data);
    io.emit('newJobNotification', { message: `New job posted: ${data.message}` });
  });

  // Listen for 'newFeedback' event and broadcast to all connected clients
  socket.on('newFeedback', (data) => {
    console.log('New feedback received: ', data);
    io.emit('newFeedbackNotification', { message: `New feedback for employee: ${data.message}` });
  });

  // Listen for disconnection event
  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

// Start salary scheduler as per your previous implementation
const { startScheduler } = require("./utils/salaryScheduler");
startScheduler();

// Start server with Socket.io and Express on the same port
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
