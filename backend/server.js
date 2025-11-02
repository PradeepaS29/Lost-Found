// const express = require("express");
// const mongoose = require("mongoose");
// const multer = require("multer");
// const cors = require("cors");
// const path = require("path");

// const app = express();

// // Middleware
// app.use(express.json());
// app.use(cors());
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// // ✅ MongoDB connection
// mongoose
//   .connect("mongodb://127.0.0.1:27017/lostfoundDB", {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.error("❌ MongoDB Connection Failed:", err));

// // ✅ Schema & Model
// const itemSchema = new mongoose.Schema({
//   title: String,
//   description: String,
//   location: String,
//   date: String,
//   image: String,
// });

// const Item = mongoose.model("Item", itemSchema);

// // ✅ File upload setup (multer)
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname));
//   },
// });
// const upload = multer({ storage });

// // ✅ Routes

// // Home route
// app.get("/", (req, res) => {
//   res.send("🚀 Lost & Found Backend Running!");
// });

// // Get all items
// app.get("/api/items", async (req, res) => {
//     console.log("GET /api/items called");
//   try {
//     const items = await Item.find();
//     res.json(items);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch items" });
//   }
// });

// // Add a new item
// app.post("/api/items", upload.single("image"), async (req, res) => {
//   try {
//     const newItem = new Item({
//       title: req.body.title,
//       description: req.body.description,
//       location: req.body.location,
//       date: req.body.date,
//       image: req.file ? `/uploads/${req.file.filename}` : null,
//     });

//     await newItem.save();
//     res.json({ message: "✅ Item added successfully!", item: newItem });
//   } catch (err) {
//     res.status(500).json({ error: "❌ Failed to add item" });
//   }
// });

// // ✅ Start server
// const PORT = 5000;
// app.listen(PORT, () => console.log(`🚀 Lost & Found Backend running on port ${PORT}`));




// backend/server.js
const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON and form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files (optional)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Serve the frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

// Example test route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// For any other route, send index.html
app.get((req, res) => {
  res.sendFile(path.join(__dirname, "../frontend", "index.html"));
});


app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
