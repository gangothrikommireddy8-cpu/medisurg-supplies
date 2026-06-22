import Order from '../models/Order.js';

export async function createOrder(req, res) {
  const order = await Order.create({ ...req.body, user: req.user._id });
  res.status(201).json({ order, message: 'Order confirmation email queued' });
}

export async function myOrders(req, res) {
  const orders = await Order.find({ user: req.user._id }).populate('items.product', 'name slug');
  res.json({ orders });
}

export async function allOrders(req, res) {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json({ orders });
}

export async function updateOrderStatus(req, res) {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status, trackingNumber: req.body.trackingNumber },
    { new: true }
  );
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json({ order, message: 'Order status notification queued' });
}

export async function requestReturn(req, res) {
  const order = await Order.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { returnRequest: { requested: true, reason: req.body.reason, status: 'Requested' } },
    { new: true }
  );
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json({ order });
}
