import Razorpay from 'razorpay';
import Stripe from 'stripe';

export async function createRazorpayOrder(req, res) {
  const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  });
  const order = await razorpay.orders.create({
    amount: Math.round(req.body.amount * 100),
    currency: 'INR',
    receipt: `medisurg_${Date.now()}`
  });
  res.json({ order });
}

export async function createStripeIntent(req, res) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '');
  const intent = await stripe.paymentIntents.create({
    amount: Math.round(req.body.amount * 100),
    currency: 'inr',
    metadata: { source: 'MediSurg Supplies' }
  });
  res.json({ clientSecret: intent.client_secret });
}
