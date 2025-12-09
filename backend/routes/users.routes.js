const express = require("express");
const { UserModel } = require("../models/users.models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { BlackListModel } = require("../models/blacklist");
require("dotenv").config();

const usersRouter = express.Router();

// ========================= REGISTER ===========================
usersRouter.post("/register", async (req, res) => {
  try {
    const { name, email, password, age, city, job, image } = req.body;

    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = new UserModel({
      name,
      email,
      password: hash,
      age,
      city,
      job,
      image,
    });

    await user.save();
    res.status(201).json({ message: "User registered successfully", user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// =========================== LOGIN =============================
usersRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ error: "Invalid credentials" });

    const JWT_SECRET = process.env.JWT_SECRET;

    const token = jwt.sign(
      { userId: user._id, user: user.name, role: user.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    const refreshToken = jwt.sign(
      { userId: user._id, user: user.name },
      JWT_SECRET,
      { expiresIn: "30d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      refreshToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// =========================== LOGOUT =============================
usersRouter.post("/logout", async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(400).json({ error: "Token missing" });

    const blacklisted = new BlackListModel({ token });
    await blacklisted.save();

    res.status(200).json({ message: "User logged out" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ======================= REFRESH TOKEN ==========================
usersRouter.post("/refresh-token", async (req, res) => {
  try {
    const refreshToken = req.headers.authorization?.split(" ")[1];
    if (!refreshToken)
      return res.status(400).json({ error: "Refresh token missing" });

    const JWT_SECRET = process.env.JWT_SECRET;

    jwt.verify(refreshToken, JWT_SECRET, (err, decoded) => {
      if (err) return res.status(403).json({ error: "Invalid refresh token" });

      const newAccessToken = jwt.sign(
        {
          userId: decoded.userId,
          user: decoded.user,
          role: decoded.role,
        },
        JWT_SECRET,
        { expiresIn: "7d" }
      );

      res.json({
        message: "New token issued",
        token: newAccessToken,
      });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// ======================= MAKE USER A TEACHER ======================
usersRouter.get("/Teachme/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;

    const user = await UserModel.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.role = "teacher";
    await user.save();

    res.status(200).json({ message: "User role updated to teacher" });
  } catch (err) {
    res.status(400).json({ 
      message: "Something went wrong", 
      error: err.message 
    });
  }
});

// ======================= GET ALL USERS (ADMIN) ==================
usersRouter.get("/", async (req, res) => {
  try {
    const users = await UserModel.find().select("-password");
    res.status(200).json({ users });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = usersRouter;
