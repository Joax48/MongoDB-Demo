import express from "express";
import mongoose from "mongoose";

const router = express.Router();

const userSchema = new mongoose.Schema({
  nombre: String,
  edad: Number,
});

const User = mongoose.model("User", userSchema);

// CREATE
router.post("/", async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
});

// READ
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(user);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "Usuario eliminado" });
});

export default router;
