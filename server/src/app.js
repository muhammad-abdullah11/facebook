//importing modules
const express = require("express");
const app = express();
const cors = require("cors");
const cookieParser = require("cookie-parser");

//middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}))
app.use(cookieParser());
app.use("/uploads", express.static("uploads"));

// Global Request Logger
app.use((req, res, next) => {
  console.log(`>>> ${req.method} ${req.url}`);
  next();
});

//routes
app.use("/api/v1/user", require("./routes/userRoutes"));
app.use("/api/v1/post", require("./routes/postRoutes"));
app.use("/api/v1/reel", require("./routes/reelRoutes"));
app.use("/api/v1/story", require("./routes/storyRoutes"));
app.use("/api/v1/product", require("./routes/productRoutes"));

// Global Error Handler
app.use((err, req, res, next) => {
  console.log(err);
  console.error("!!! BACKEND ERROR:", err.message);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
    error: process.env.NODE_ENV === "development" ? err : {}
  });
});

module.exports = app;
