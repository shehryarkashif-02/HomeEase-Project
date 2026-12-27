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
const pool = require("./config/db");  // PostgreSQL connection pool (pg)
const { initPostgres } = require("./scripts/initPostgres");

// Initialize the Express app
const app = express();
const server = http.createServer(app);  // Create HTTP server for socket.io
const io = socketIo(server);  // Initialize Socket.io
app.set("io", io);

// Middleware Setup
app.use(helmet());  // Adds security-related HTTP headers
app.use(cors());  // Enables Cross-Origin Request Sharing (CORS)
app.use(express.json());  // Parses incoming JSON requests
app.use(morgan("dev"));  // Logs HTTP requests in development format

// Test PostgreSQL connection & auto-initialize schema on startup
initPostgres();

// Basic route & healthcheck for Railway
app.get("/", (req, res) => {
  res.send("✅ HomeEase PostgreSQL backend is running!");
});

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1 AS ok");
    res.json({ status: "ok", database: "postgresql", timestamp: new Date().toISOString() });
  } catch (err) {
    res.status(503).json({ status: "degraded", database: "disconnected", error: err.message });
  }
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

const contractRoutes = require("./routes/contractRoutes");
app.use("/api/contracts", contractRoutes);

const leaveRoutes = require("./routes/leaveRoutes");
app.use("/api/leaves", leaveRoutes);

const portalRoutes = require("./routes/portalRoutes");
app.use("/api/portal", portalRoutes);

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
