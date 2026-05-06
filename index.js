const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ MongoDB Atlas Connection (ONLY ONE)
mongoose.connect("mongodb://127.0.0.1:27017/myapp")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Error:", err));

// ✅ Schema
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  }
});

// ✅ Model
const User = mongoose.model("User", UserSchema);

// ✅ ROOT
app.get("/", (req, res) => {
  res.send("🚀 API is running...");
});

// ✅ GET USERS
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    console.error("❌ Fetch Error:", err);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// ✅ ADD USER
app.post("/users", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Name is required" });
    }

    const newUser = new User({ name });
    await newUser.save();

    res.json({ message: "User added successfully", user: newUser });
  } catch (err) {
    console.error("❌ Insert Error:", err);
    res.status(500).json({ error: "Insert failed" });
  }
});

// ✅ DELETE USER
app.delete("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await User.findByIdAndDelete(id);

    res.json({ message: "User deleted" });
  } catch (err) {
    console.error("❌ Delete Error:", err);
    res.status(500).json({ error: "Delete failed" });
  }
});

// ✅ UPDATE USER (ADDED - important for CRUD)
app.put("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name },
      { new: true }
    );

    res.json({ message: "User updated", user: updatedUser });
  } catch (err) {
    console.error("❌ Update Error:", err);
    res.status(500).json({ error: "Update failed" });
  }
});

// ✅ START SERVER
const PORT = 5004;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});