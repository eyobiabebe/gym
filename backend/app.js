// app.js
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

// Middleware
const authMiddleware = require("./middleware/authMiddleware");

// Route imports
const authRoutes = require("./routes/authRoutes");
const classRoutes = require("./routes/classRoutes");
const equipmentRoutes = require("./routes/equipmentRoutes");
const membershipRoutes = require("./routes/membershipRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const staffRoutes = require("./routes/staffRoutes");
const userRoutes = require("./routes/userRoutes");
const bookingRoutes=require("./routes/bookingRoutes");
const session = require("express-session");
const passport = require("./config/passport");
const membershipPlanRoutes = require("./routes/membershipPlanRoutes");
const gymRoutes=require("./routes/gymRoutes");
const attendanceRoutes=require("./routes/attendanceRoutes")
const notificationRoutes=require("./routes/notificationRoutes")

const app = express();

// Global middleware
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());


app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: process.env.SESSION_SECRET || "some secret",
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());

// Public routes
app.use("/api/auth", authRoutes);



// Protected routes
app.use("/api/classes", authMiddleware, classRoutes);
app.use("/api/equipment", authMiddleware, equipmentRoutes);
app.use("/api/memberships", authMiddleware, membershipRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/staff", authMiddleware, staffRoutes);
app.use("/api/users", authMiddleware, userRoutes);
app.use("/api/booking", authMiddleware, bookingRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/gyms', gymRoutes);
app.use('/api/plan', membershipPlanRoutes);
// Root route
app.get("/", (req, res) => {
  res.send("💪 Gym Management System API is up and running!");
});

module.exports = app;
