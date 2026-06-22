import express from 'express';
import { customers, dashboard, setCustomerBlocked } from '../controllers/adminController.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/dashboard', protect, adminOnly, dashboard);
router.get('/customers', protect, adminOnly, customers);
router.patch('/customers/:id/block', protect, adminOnly, setCustomerBlocked);

router.get('/reports/sales', protect, adminOnly, (req, res) => {
  res.json({
    daily: [
      { date: '2026-06-18', revenue: 84200 },
      { date: '2026-06-19', revenue: 113500 },
      { date: '2026-06-20', revenue: 99500 }
    ],
    monthly: [
      { month: 'April', revenue: 1240000 },
      { month: 'May', revenue: 1515000 },
      { month: 'June', revenue: 1845200 }
    ]
  });
});

router.put('/website/settings', protect, adminOnly, (req, res) => {
  res.json({ message: 'Website settings updated', settings: req.body });
});

export default router;
