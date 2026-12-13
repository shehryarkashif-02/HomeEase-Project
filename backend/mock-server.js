// backend/mock-server.js
// Standalone Mock Server for HomeEase Frontend (No XAMPP / MySQL required)

const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = "homeease_secret";

app.use(cors());
app.use(express.json());

// In-Memory Data Store for Mocking
const mockUsers = [
  { id: 1, name: "Employer Demo", email: "employer@test.com", role: "employer", phone: "03001234567", city: "Lahore", address: "Model Town, Lahore", cnic: "35202-1234567-1", cnic_verified: 1, employment_type: "Full-Time", profile_pic: null },
  { id: 2, name: "Employee Demo", email: "employee@test.com", role: "employee", phone: "03007654321", city: "Karachi", address: "DHA, Karachi", cnic: "42101-9876543-2", cnic_verified: 1, employment_type: "Part-Time", profile_pic: null },
  { id: 3, name: "Admin User", email: "admin@test.com", role: "admin", phone: "03000000000", city: "Islamabad", address: "F-7, Islamabad", cnic: "61101-1111111-1", cnic_verified: 1, employment_type: "Full-Time", profile_pic: null },
];

const mockServices = [
  { id: 1, name: "House Cleaning", description: "Deep cleaning services for home", hourly_rate: 1500, category: "Cleaning", created_at: new Date().toISOString() },
  { id: 2, name: "Plumbing", description: "Fix leakages, pipe fittings, and bath fixtures", hourly_rate: 2000, category: "Maintenance", created_at: new Date().toISOString() },
  { id: 3, name: "Electrician", description: "Wiring, switchboard repair, appliance installation", hourly_rate: 1800, category: "Maintenance", created_at: new Date().toISOString() },
  { id: 4, name: "Cooking & Catering", description: "Home cooked meal preparation and chef services", hourly_rate: 2500, category: "Domestic", created_at: new Date().toISOString() },
  { id: 5, name: "Babysitting / Nanny", description: "Childcare and baby supervision at home", hourly_rate: 1200, category: "Domestic", created_at: new Date().toISOString() },
];

const mockJobs = [
  { id: 101, title: "Full House Deep Clean", service_id: 1, service: "House Cleaning", employer_id: 1, employer_name: "Employer Demo", status: "open", price: 5000, location: "Lahore", created_at: new Date().toISOString(), description: "Need 2 workers for 4 hours cleaning." },
  { id: 102, title: "Kitchen Plumbing Fix", service_id: 2, service: "Plumbing", employer_id: 1, employer_name: "Employer Demo", status: "open", price: 3000, location: "Lahore", created_at: new Date().toISOString(), description: "Sink pipe leaking under counter." }
];

const mockBookings = [
  { id: 1, job_id: 101, employee_id: 2, employee: "Employee Demo", employer_id: 1, employer: "Employer Demo", service: "House Cleaning", status: "confirmed", created_at: new Date().toISOString(), description: "Full House Deep Clean" }
];

const mockNotifications = [
  { id: 1, user_id: 1, message: "Welcome to HomeEase Mock Mode!", is_read: false, created_at: new Date().toISOString() },
  { id: 2, user_id: 2, message: "You have a new booking invitation.", is_read: false, created_at: new Date().toISOString() }
];

const mockAttendance = [
  { id: 1, employee_id: 2, date: new Date().toISOString().split('T')[0], status: "Present", check_in: "09:00 AM", check_out: "05:00 PM" }
];

// Auth Middleware Helper
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    // Return default user if no token sent (for smooth frontend testing)
    req.user = { id: 1, role: "employer", name: "Employer Demo" };
    return next();
  }

  const token = authHeader.split(" ")[1];
  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      req.user = { id: 1, role: "employer", name: "Employer Demo" };
    } else {
      req.user = decoded;
    }
    next();
  });
};

// Root route
app.get("/", (req, res) => {
  res.send("✅ HomeEase MOCK backend is running! (No database required)");
});

// ----------------- AUTH ROUTES -----------------
const handleLogin = (req, res) => {
  const { email, password } = req.body;
  let user = mockUsers.find(u => u.email.toLowerCase() === (email || '').toLowerCase());
  
  if (!user) {
    // Auto-create or return default user so login never fails during mock testing
    user = {
      id: Date.now(),
      name: email ? email.split('@')[0] : "Demo User",
      email: email || "user@test.com",
      role: email && email.includes("admin") ? "admin" : (email && email.includes("employee") ? "employee" : "employer"),
      city: "Lahore",
      phone: "03001234567"
    };
  }

  const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: "24h" });
  res.json({ token, user, message: "Mock login successful" });
};

app.post("/api/auth/login", handleLogin);
app.post("/api/users/login", handleLogin);

const handleRegister = (req, res) => {
  const { name, email, role, city, phone } = req.body;
  const newUser = {
    id: Date.now(),
    name: name || "New User",
    email: email || "newuser@test.com",
    role: role || "employer",
    city: city || "Lahore",
    phone: phone || "03000000000",
    cnic_verified: 1
  };
  mockUsers.push(newUser);
  const token = jwt.sign({ id: newUser.id, role: newUser.role, name: newUser.name }, JWT_SECRET, { expiresIn: "24h" });
  res.status(201).json({ message: "Registration successful (Mock)", token, user: newUser });
};

app.post("/api/auth/register", handleRegister);
app.post("/api/users/register", handleRegister);

app.get("/api/auth/profile", authMiddleware, (req, res) => {
  const user = mockUsers.find(u => u.id === req.user.id) || mockUsers[0];
  res.json(user);
});

// ----------------- USER ROUTES -----------------
app.get("/api/users/me", authMiddleware, (req, res) => {
  const user = mockUsers.find(u => u.id === req.user.id) || mockUsers[0];
  res.json(user);
});

app.put("/api/users/me", authMiddleware, (req, res) => {
  const user = mockUsers.find(u => u.id === req.user.id) || mockUsers[0];
  Object.assign(user, req.body);
  res.json({ message: "Profile updated successfully (Mock)", user });
});

app.put("/api/users/me/password", authMiddleware, (req, res) => {
  res.json({ message: "Password updated successfully (Mock)" });
});

app.get("/api/users", authMiddleware, (req, res) => {
  res.json(mockUsers);
});

// ----------------- SERVICES ROUTES -----------------
app.get("/api/services", (req, res) => {
  res.json(mockServices);
});

app.get("/api/services/me/services", authMiddleware, (req, res) => {
  res.json(mockServices);
});

app.post("/api/services", authMiddleware, (req, res) => {
  const newService = { id: Date.now(), ...req.body, created_at: new Date().toISOString() };
  mockServices.push(newService);
  res.status(201).json({ message: "Service created successfully", service: newService });
});

app.post("/api/services/me/services", authMiddleware, (req, res) => {
  const newService = { id: Date.now(), ...req.body, created_at: new Date().toISOString() };
  mockServices.push(newService);
  res.status(201).json({ message: "Service added successfully", service: newService });
});

app.delete("/api/services/:id", authMiddleware, (req, res) => {
  res.json({ message: "Service deleted successfully (Mock)" });
});

app.delete("/api/services/me/services/:id", authMiddleware, (req, res) => {
  res.json({ message: "Service removed successfully (Mock)" });
});

// ----------------- JOBS ROUTES -----------------
app.get("/api/jobs", (req, res) => {
  res.json(mockJobs);
});

app.post("/api/jobs", authMiddleware, (req, res) => {
  const newJob = {
    id: Date.now(),
    title: req.body.title || "New Job Listing",
    description: req.body.description || "",
    service_id: req.body.service_id || 1,
    employer_id: req.user.id,
    employer_name: req.user.name || "Employer Demo",
    status: "open",
    price: req.body.price || 2000,
    location: req.body.location || "Lahore",
    created_at: new Date().toISOString()
  };
  mockJobs.push(newJob);
  res.status(201).json({ message: "Job posted successfully (Mock)", job: newJob });
});

// ----------------- BOOKINGS ROUTES -----------------
app.get("/api/bookings", authMiddleware, (req, res) => {
  res.json(mockBookings);
});

app.get("/api/bookings/employer/:id", authMiddleware, (req, res) => {
  res.json(mockBookings);
});

app.get("/api/bookings/employee/:id", authMiddleware, (req, res) => {
  res.json(mockBookings);
});

app.post("/api/bookings", authMiddleware, (req, res) => {
  const newBooking = {
    id: Date.now(),
    job_id: req.body.job_id || 101,
    employee_id: req.body.employee_id || 2,
    employer_id: req.user.id,
    status: "confirmed",
    created_at: new Date().toISOString()
  };
  mockBookings.push(newBooking);
  res.status(201).json({ message: "Booking created successfully (Mock)", bookingId: newBooking.id });
});

// ----------------- ATTENDANCE ROUTES -----------------
app.get("/api/attendance", authMiddleware, (req, res) => {
  res.json(mockAttendance);
});

app.post("/api/attendance/checkin", authMiddleware, (req, res) => {
  res.json({ message: "Checked in successfully (Mock)" });
});

app.post("/api/attendance/checkout", authMiddleware, (req, res) => {
  res.json({ message: "Checked out successfully (Mock)" });
});

// ----------------- NOTIFICATIONS ROUTES -----------------
app.get("/api/notifications", authMiddleware, (req, res) => {
  res.json(mockNotifications);
});

app.put("/api/notifications/:id/read", authMiddleware, (req, res) => {
  res.json({ message: "Notification marked as read (Mock)" });
});

// ----------------- ADMIN ROUTES -----------------
app.get("/api/admin/stats", authMiddleware, (req, res) => {
  res.json({
    totalUsers: mockUsers.length,
    totalJobs: mockJobs.length,
    totalBookings: mockBookings.length,
    pendingCNICVerifications: 0
  });
});

app.get("/api/admin/users", authMiddleware, (req, res) => {
  res.json(mockUsers);
});

// ----------------- PAYMENTS / FEEDBACK / WAITING LIST -----------------
app.get("/api/payments", authMiddleware, (req, res) => {
  res.json([{ id: 1, amount: 3000, status: "completed", date: new Date().toISOString() }]);
});

app.get("/api/feedback", (req, res) => {
  res.json([{ id: 1, user: "John", comment: "Great service!", rating: 5 }]);
});

app.get("/api/waiting-list", authMiddleware, (req, res) => {
  res.json([]);
});

// Catch-all route to prevent 404 broken pages on unhandled endpoints
app.use((req, res) => {
  console.log(`[MOCK SERVER] Unhandled ${req.method} request to ${req.originalUrl}`);
  res.json({ message: "Mock endpoint response", ok: true, data: [] });
});

app.listen(PORT, () => {
  console.log(`
=====================================================
🚀 MOCK SERVER RUNNING on http://localhost:${PORT}
✅ No MySQL / XAMPP required!
✅ Ready for testing frontend.
=====================================================
  `);
});
