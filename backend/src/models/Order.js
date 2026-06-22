import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    name: String,
    image: String,
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [orderItemSchema],
    shippingAddress: {
      name: String,
      phone: String,
      line1: String,
      city: String,
      state: String,
      postalCode: String,
      country: { type: String, default: 'India' }
    },
    payment: {
      provider: { type: String, enum: ['razorpay', 'stripe', 'cod'], default: 'razorpay' },
      status: { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
      transactionId: String
    },
    subtotal: Number,
    tax: Number,
    shipping: Number,
    total: Number,
    status: {
      type: String,
      enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled', 'Returned'],
      default: 'Pending'
    },
    invoiceUrl: String,
    trackingNumber: String,
    returnRequest: {
      requested: { type: Boolean, default: false },
      reason: String,
      status: { type: String, enum: ['None', 'Requested', 'Approved', 'Rejected'], default: 'None' }
    }
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
