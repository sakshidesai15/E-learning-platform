const express = require("express");
const { connection } = require("./db");

// ROUTE IMPORTS
const userRouter = require("./routes/users.routes");
const { courseRoute } = require("./routes/courses.route");
const { videoRoute } = require("./routes/videos.route");

const cors = require("cors");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();

// MIDDLEWARES
app.use(cors());
app.use(express.json());

// 🔍 DEBUG LOGS — helps us find which route is undefined
console.log("userRouter =", userRouter);
console.log("courseRoute =", courseRoute);
console.log("videoRoute =", videoRoute);

// ROUTES
app.use("/users", userRouter);
app.use("/courses", courseRoute);
app.use("/videos", videoRoute);

// REGENERATE TOKEN
app.get("/regenerateToken", (req, res) => {
  const rToken = req.headers.authorization?.split(" ")[1];

  try {
    const decoded = jwt.verify(rToken, process.env.JWT_SECRET);

    const token = jwt.sign(
      { userId: decoded.userId, user: decoded.user },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({ msg: "Token created", token });
  } catch (err) {
    res.status(400).json({ msg: "Invalid refresh token", error: err.message });
  }
});

// DEFAULT ROUTE
app.get("/", (req, res) => {
  res.status(200).json({ message: "Welcome to SRM's Backend" });
});

// SERVER START
app.listen(process.env.port, async () => {
  try {
    await connection;
    console.log("Connected to DB");
    console.log(`Server running on port ${process.env.port}`);
  } catch (error) {
    console.log("Error connecting to DB:", error.message);
  }
});
