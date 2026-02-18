const express = require("express");
const Product = require("../models/Product");
const multer = require("multer");

const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// Store product
router.post("/", upload.single("image"), async (req, res) => {
  const product = new Product({
    name: req.body.name,
    price: req.body.price,
    image: req.file.filename
  });

  await product.save();
  res.json(product);
});

// Delete product
const fs = require("fs");
const path = require("path");

router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Delete image from uploads folder
    const imagePath = path.join(__dirname, "..", "uploads", product.image);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    // Delete product from MongoDB
    await Product.findByIdAndDelete(req.params.id);

    res.json({ message: "Product and image deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error deleting product" });
  }
});


// Fetch products
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

module.exports = router;
