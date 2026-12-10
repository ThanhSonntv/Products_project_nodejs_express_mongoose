const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());

const PORT = process.env.PORT_SERVER;

const productSchema = new mongoose.Schema({
  name: { type: String },
  brand: { type: String },
  size: { type: String },
  color: { type: String },
  price: { type: Number },
  quantity: { type: Number },
});

const Product = mongoose.model("products", productSchema);
// API get

app.post("/products", async (req, res) => {
  const { name, brand, size, color, price, quantity } = req.body;
  const obj = await Product.create({
    name,
    brand,
    size,
    color,
    price,
    quantity,
  });

  res.status(201).json({ obj });
});

// get API toan danh sach
app.get("/products", async (req, res) => {
  const obj = await Product.find();
  if (!obj) {
    return res.status(200).json({
      message: "Khong ton tai san pham!",
    });
  }
  res.status(201).json(obj);
});

// get API theo ID
app.get("/products/:id", async (req, res) => {
  const obj = await Product.findById(req.params.id);
  if (!obj) {
    return res.status(200).json({
      message: "Khong ton tai san pham!",
    });
  }
  res.status(201).json(obj);
});

// delete API theo ID
app.delete("/products/:id", async (req, res) => {
  const obj = await Product.findByIdAndDelete(req.params.id);
  if (!obj) {
    return res.status(200).json({
      message: "Khong ton tai san pham!",
    });
  }
  res.status(201).json({
    message: "Xoa thanh cong",
  });
});

// PUT API
app.put("/products/:id", async (req, res) => {
  const { name, brand, size, color, price, quantity } = req.body;
  const obj = await Product.findByIdAndUpdate(req.params.id);
  if (!obj) {
    return res.status(200).json({
      message: "Khong ton tai san pham!",
    });
  }
  obj.name = name;
  obj.brand = brand;
  obj.size = size;
  obj.color = color;
  obj.price = price;
  obj.quantity = quantity;

  await obj.save();

  res.status(201).json(obj);
});

const start = async () => {
  await mongoose.connect(process.env.MONGODB_URL);

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
};

start();
