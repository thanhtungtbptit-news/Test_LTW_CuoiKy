import express from 'express';
import { verifyToken, requireRole } from '../middlewares/auth.middleware.js';
import { createContract, terminateContract } from '../controllers/contract.controller.js';
import Contract from '../models/Contract.model.js';

const router = express.Router();

router.get('/', verifyToken, async (req, res, next) => {
  try {
    const filter = req.user.role === 'tenant' ? { tenantId: req.user.id } : {};
    const contracts = await Contract.find(filter)
      .populate('roomId', 'roomNumber floor area price')
      .populate('tenantId', 'fullName phone email')
      .sort({ createdAt: -1 });
    res.status(200).json({ data: contracts });
  } catch (err) { next(err); }
});

router.post('/', verifyToken, requireRole('landlord'), createContract);
router.patch('/:id/terminate', verifyToken, requireRole('landlord'), terminateContract);

export default router;