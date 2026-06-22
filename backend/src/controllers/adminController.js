import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

export async function dashboard(req, res) {
  const [orders, products, customers, lowStock] = await Promise.all([
    Order.find(),
    Product.countDocuments(),
    User.countDocuments({ role: 'customer' }),
    Product.find({ $expr: { $lte: ['$stock', '$lowStockThreshold'] } }).select('name stock lowStockThreshold')
  ]);

  const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
  res.json({
    totalRevenue,
    totalOrders: orders.length,
    totalCustomers: customers,
    totalProducts: products,
    lowStock,
    recentOrders: orders.slice(-10).reverse()
  });
}

export async function customers(req, res) {
  const users = await User.find({ role: 'customer' }).select('-password').sort({ createdAt: -1 });
  res.json({ customers: users });
}

export async function setCustomerBlocked(req, res) {
  const user = await User.findByIdAndUpdate(req.params.id, { isBlocked: req.body.isBlocked }, { new: true });
  if (!user) return res.status(404).json({ message: 'Customer not found' });
  res.json({ user });
}
