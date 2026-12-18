
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { rateLimit } = require("express-rate-limit");

dotenv.config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

const app = express();

const frontendOrigins = (
  process.env.FRONTEND_ORIGINS || "http://localhost:5173"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const validateJwtSecret = () => {
  const secret = process.env.JWT_SECRET;

  if (
    !secret ||
    secret.trim() !== secret ||
    Buffer.byteLength(secret, "utf8") < 32 ||
    /^replace[_-]?with/i.test(secret)
  ) {
    throw new Error(
      "JWT_SECRET must be a non-placeholder secret of at least 32 bytes."
    );
  }
};

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many authentication requests. Please try again later."
  }
});

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || frontendOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(null, false);
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

app.use(express.json({ limit: "50kb" }));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to JobConnect API!",
    status: "Server is running successfully"
  });
});

console.log("Auth Routes:", typeof authRoutes);
console.log("Job Routes:", typeof jobRoutes);
console.log("Application Routes:", typeof applicationRoutes);

app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error.type === "entity.too.large") {
    return res.status(413).json({
      message: "Request body is too large."
    });
  }

  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({
      message: "Invalid JSON request body."
    });
  }

  console.error("API Error:", error.message);

  return res.status(500).json({
    message: "Internal server error."
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    validateJwtSecret();
    await connectDB();

    app.listen(PORT, () => {
      console.log(`JobConnect server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();

