const express = require("express");
const Order = require("../models/Order");
const Product = require("../models/Product");
const { protect, admin } = require("../middleware/auth");

const router = express.Router();

router.post("/", protect, async (req, res) => {
  const { items, shippingAddress } = req.body;
  if (!items?.length) return res.status(400).json({ message: "No items" });
  let total = 0;
  for (const item of items) {
    const product = await Product.findById(item.product);
    if (!product) return res.status(404).json({ message: `Product ${item.product} not found` });
    if (product.stock < item.quantity) return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
    item.name = product.name;
    item.price = product.price;
    total += product.price * item.quantity;
    product.stock -= item.quantity;
    await product.save();
  }
  const order = await Order.create({ user: req.user._id, items, total, shippingAddress });
  res.status(201).json(order);
});

router.get("/myorders", protect, async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
});

router.get("/", protect, admin, async (req, res) => {
  const orders = await Order.find({}).populate("user", "name email");
  res.json(orders);
});

router.get("/:id", protect, async (req, res) => {
  const order = await Order.findById(req.params.id).populate("user", "name email");
  if (!order) return res.status(404).json({ message: "Order not found" });
  if (!req.user.isAdmin && order.user._id.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not authorized" });
  }
  res.json(order);
});

router.put("/:id/status", protect, admin, async (req, res) => {
  const { status } = req.body;
  const validStatuses = ["pending", "confirmed", "shipped", "delivered", "cancelled", "refunded"];
  if (!validStatuses.includes(status)) return res.status(400).json({ message: "Invalid status" });
  const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!order) return res.status(404).json({ message: "Order not found" });
  res.json(order);
});

router.put("/:id/cancel", protect, async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });
  if (!req.user.isAdmin && order.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not authorized" });
  }
  if (order.status !== "pending") return res.status(400).json({ message: "Can only cancel pending orders" });
  order.status = "cancelled";
  for (const item of order.items) {
    await Product.findByIdAndUpdate(item.product, { $inc: { stock: item.quantity } });
  }
  await order.save();
  res.json(order);
});

router.put("/:id/refund", protect, admin, async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });
  if (order.status !== "delivered") return res.status(400).json({ message: "Can only refund delivered orders" });
  order.status = "refunded";
  for (const item of order.items) {
    await Product.findByIdAndUpdate(item.product, { $inc: { stock: item.quantity } });
  }
  await order.save();
  res.json(order);
});

module.exports = router;
