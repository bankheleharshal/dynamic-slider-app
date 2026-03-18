 const mongoose = require("mongoose");

const sliderSchema = new mongoose.Schema({
  title: { type: String, required: true },
  image: { type: String, required: true }, // store image path or URL
  link: { type: String, default: "#" }    // optional link
});

module.exports = mongoose.model("Slider", sliderSchema);