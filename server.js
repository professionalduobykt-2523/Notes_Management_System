const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend files locally if needed
app.use(express.static(path.join(__dirname, "public")));

// MongoDB connection from environment variable
const MONGODB_URI = process.env.MONGODB_URI;

const NotesSchema = new mongoose.Schema({
  date: {
    type: String,
    required: true
  },
  text: {
    type: String,
    required: true
  }
});

const Note = mongoose.model("notes", NotesSchema);

// Get all notes
app.get("/record", async (req, res) => {
  try {
    res.json(await Note.find());
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch notes" });
  }
});

// Add a note
app.post("/record", async (req, res) => {
  try {
    const { date, text } = req.body;
    const note = await Note.create({ date, text });
    res.status(201).json(note);
  } catch (error) {
    res.status(400).json({ message: "Failed to create note" });
  }
});

// Find notes by date
app.get("/record/:date", async (req, res) => {
  try {
    const result = await Note.find({ date: req.params.date });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Failed to find notes" });
  }
});

// Update a note
app.put("/record/:id", async (req, res) => {
  try {
    const updated = await Note.findByIdAndUpdate(
      req.params.id,
      { date: req.body.date, text: req.body.text },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: "Failed to update note" });
  }
});

// Delete a note
app.delete("/record/:id", async (req, res) => {
  try {
    const deleted = await Note.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Failed to delete note" });
  }
});

// Start server after connecting to MongoDB
const PORT = process.env.PORT || 3000;

async function startServer() {
  if (!MONGODB_URI) {
    console.error("Missing MONGODB_URI environment variable");
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected successfully");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error.message);
    process.exit(1);
  }
}

startServer();