const express = require("express");
const mongoose = require("mongoose");
const Room = require("./models/Room");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://mongodb:27017/roomdb")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("Room Rental Backend + MongoDB Working 🚀");
});

// ✅ Add Room API
app.post("/add-room", async (req, res) => {
  try {
    const room = new Room(req.body);
    await room.save();
    res.json({ message: "Room Added Successfully ✅", room });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Get All Rooms API
app.get("/rooms", async (req, res) => {
  const rooms = await Room.find();
  res.json(rooms);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
