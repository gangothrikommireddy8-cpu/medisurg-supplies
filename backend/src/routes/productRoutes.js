import express from 'express';
import multer from 'multer';
import {
  addReview,
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  updateProduct
} from '../controllers/productController.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

router.get('/', listProducts);
router.get('/:slug', getProduct);
router.post('/', protect, adminOnly, createProduct);
router.put('/:id', protect, adminOnly, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);
router.post('/:id/reviews', protect, addReview);
router.post('/:id/images', protect, adminOnly, upload.array('images', 8), (req, res) => {
  res.json({ message: 'Image upload endpoint ready for Cloudinary streaming', files: req.files.length });
});

export default router;
