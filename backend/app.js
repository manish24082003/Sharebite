var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
const cors = require("cors");
const connectDB = require("./config/db");

// ✅ Connect to MongoDB
connectDB();

// ✅ Create express app FIRST
var app = express();

// ✅ Middleware setup
app.use(logger("dev"));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// ✅ Routes
var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
var authRouter = require("./routes/auth"); // 👈 You said you created this, so this is correct now
const donationsRouter = require("./routes/donations");

// ✅ Mount routes AFTER middleware
app.use("/", indexRouter);
app.use("/users", usersRouter);
app.use("/api/auth", authRouter); // 👈 Will handle /api/auth/register and /api/auth/login
app.use("/api/donations", donationsRouter);

// ✅ Export app for bin/www
module.exports = app;
