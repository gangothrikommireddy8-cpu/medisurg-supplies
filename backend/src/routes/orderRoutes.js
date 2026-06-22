import express from 'express';
import { allOrders, createOrder, myOrders, requestReturn, updateOrderStatus } from '../controllers/orderController.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/mine', protect, myOrders);
router.get('/', protect, adminOnly, allOrders);
router.patch('/:id/status', protect, adminOnly, updateOrderStatus);
router.post('/:id/return', protect, requestReturn);

export default router;
