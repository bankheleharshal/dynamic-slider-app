 const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/sliderDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

// View Engine
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Static Files
app.use(express.static(path.join(__dirname, "public")));

// Routes
const sliderRoutes = require("./routes/sliderRoutes");
app.use("/", sliderRoutes);

app.listen(3000, () => console.log("Server running on http://localhost:3000"));