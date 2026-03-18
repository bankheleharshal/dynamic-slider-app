const express = require("express");
const router = express.Router();
const Slider = require("../models/Slider");
const upload = require("../config/multer");


// Home page: display slider (Amazon-like)
router.get("/", async (req, res) => {
  try {
    const sliders = await Slider.find(); // fetch all sliders from DB
    res.render("index", { sliders });    // render index.ejs
  } catch (err) {
    console.log(err);
    res.send("Error fetching sliders for homepage");
  }
});
// 1️⃣ GET addslider form
router.get("/addslider", (req, res) => {
  res.render("addslider");
});

// 2️⃣ POST addslider form
router.post("/addslider", upload.single("sliderImage"), async (req, res) => {
  try {
    const slider = new Slider({
      sliderTitle: req.body.sliderTitle,
      sliderCaption: req.body.sliderCaption,
      sliderImage: req.file ? req.file.filename : ""
    });
    await slider.save();
    res.redirect("/view_sliders");
  } catch (err) {
    console.log(err);
    res.send("Error adding slider");
  }
});

// 3️⃣ View all sliders
router.get("/view_sliders", async (req, res) => {
  try {
    const sliders = await Slider.find();
    res.render("view_sliders", { sliders });
  } catch (err) {
    console.log(err);
    res.send("Error fetching sliders");
  }
});

// 4️⃣ Edit slider form
router.get("/edit_slider/:id", async (req, res) => {
  try {
    const slider = await Slider.findById(req.params.id);
    res.render("edit_slider", { slider });
  } catch (err) {
    console.log(err);
    res.send("Error loading edit form");
  }
});

// 5️⃣ Update slider
router.post("/edit_slider/:id", upload.single("sliderImage"), async (req, res) => {
  try {
    const updatedData = {
      sliderTitle: req.body.sliderTitle,
      sliderCaption: req.body.sliderCaption
    };
    if (req.file) updatedData.sliderImage = req.file.filename;

    await Slider.findByIdAndUpdate(req.params.id, updatedData);
    res.redirect("/view_sliders");
  } catch (err) {
    console.log(err);
    res.send("Error updating slider");
  }
});

// 6️⃣ Delete slider
router.get("/delete_slider/:id", async (req, res) => {
  try {
    await Slider.findByIdAndDelete(req.params.id);
    res.redirect("/view_sliders");
  } catch (err) {
    console.log(err);
    res.send("Error deleting slider");
  }
});

// 7️⃣ API: fetch sliders
router.get("/sliders", async (req, res) => {
  try {
    const sliders = await Slider.find();
    res.json(sliders);
  } catch (err) {
    res.status(500).json({ error: "Error fetching sliders" });
  }
});

module.exports = router;