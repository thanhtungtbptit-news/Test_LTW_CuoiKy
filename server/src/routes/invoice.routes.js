import express from 'express';
import { verifyToken, requireRole } from '../middlewares/auth.middleware.js';
import { createBulkInvoices, getInvoiceById, getDashboardStats } from '../controllers/invoice.controller.js';
import Invoice from '../models/Invoice.model.js';

const router = express.Router();

// Đặt /stats/dashboard lên trước /:id để Express không hiểu nhầm "stats" là param :id
router.get('/stats/dashboard', verifyToken, requireRole('landlord'), getDashboardStats);

router.get('/', verifyToken, async (req, res, next) => {
  try {
    const filter = req.user.role === 'tenant' ? { tenantId: req.user.id } : {};
    const invoices = await Invoice.find(filter)
      .populate('roomId', 'roomNumber')
      .populate('tenantId', 'fullName phone')
      .sort({ year: -1, month: -1 });
    res.status(200).json({ data: invoices });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', verifyToken, getInvoiceById);
router.post('/bulk', verifyToken, requireRole('landlord'), createBulkInvoices);

router.patch('/:id/pay', verifyToken, requireRole('landlord'), async (req, res, next) => {
  try {
    const updated = await Invoice.findByIdAndUpdate(
      req.params.id,
      { isPaid: true, paidAt: new Date() },
      { new: true }
    );
    res.status(200).json({ message: 'Đã đánh dấu thu tiền.', data: updated });
  } catch (err) {
    next(err);
  }
});

export default router;