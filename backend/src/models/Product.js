import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: String,
    rating: { type: Number, min: 1, max: 5 },
    comment: String
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    specifications: [String],
    images: [
      {
        url: String,
        publicId: String
      }
    ],
    price: { type: Number, required: true },
    compareAtPrice: Number,
    stock: { type: Number, default: 0 },
    lowStockThreshold: { type: Number, default: 20 },
    sku: { type: String, unique: true },
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },
    reviews: [reviewSchema],
    seo: {
      title: String,
      description: String
    }
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', category: 'text', description: 'text' });

export default mongoose.model('Product', productSchema);
