import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

dotenv.config();

const products = [
  {
    name: 'German Steel Surgical Instrument Set',
    slug: 'german-steel-surgical-instrument-set',
    category: 'Surgical Instruments',
    description: 'Precision-grade 24-piece surgical instrument set for operating rooms and specialty clinics.',
    specifications: ['24-piece sterile kit', 'Autoclavable', 'ISO 13485 supplier'],
    images: [{ url: 'https://images.unsplash.com/photo-1580281657527-47f249e8f4df?auto=format&fit=crop&w=900&q=80' }],
    price: 18999,
    stock: 42,
    sku: 'MS-SI-101',
    rating: 4.9,
    reviewCount: 38,
    isFeatured: true,
    isBestSeller: true
  },
  {
    name: 'Nitrile Surgical Gloves Box',
    slug: 'nitrile-surgical-gloves-box',
    category: 'Surgical Gloves',
    description: 'Powder-free, latex-free gloves designed for sterile medical environments.',
    specifications: ['Powder free', 'Latex free', '100 pieces'],
    images: [{ url: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=900&q=80' }],
    price: 899,
    stock: 320,
    sku: 'MS-SG-102',
    rating: 4.7,
    reviewCount: 74,
    isFeatured: true
  },
  {
    name: 'Portable Patient Monitor',
    slug: 'portable-patient-monitor',
    category: 'Hospital Equipment',
    description: 'Compact multiparameter patient monitor for critical care beds and emergency transport.',
    specifications: ['ECG, SpO2, NIBP', '8-hour battery', 'Alarm history'],
    images: [{ url: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=900&q=80' }],
    price: 64500,
    stock: 12,
    lowStockThreshold: 15,
    sku: 'MS-HE-105',
    rating: 4.9,
    reviewCount: 16,
    isBestSeller: true
  }
];

async function seed() {
  await connectDB();
  await Promise.all([Product.deleteMany({}), User.deleteMany({})]);

  await Product.insertMany(products);
  await User.create([
    {
      name: 'Admin User',
      email: 'admin@medisurgsupplies.com',
      password: 'Admin@12345',
      role: 'admin',
      isVerified: true
    },
    {
      name: 'Demo Customer',
      email: 'customer@medisurgsupplies.com',
      password: 'Customer@12345',
      role: 'customer',
      isVerified: true
    }
  ]);

  console.log('Seed complete');
  console.log('Admin: admin@medisurgsupplies.com / Admin@12345');
  console.log('Customer: customer@medisurgsupplies.com / Customer@12345');
  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
