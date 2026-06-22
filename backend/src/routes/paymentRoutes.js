import express from 'express';
import { createRazorpayOrder, createStripeIntent } from '../controllers/paymentController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/razorpay/order', protect, createRazorpayOrder);
router.post('/stripe/intent', protect, createStripeIntent);

export default router;
