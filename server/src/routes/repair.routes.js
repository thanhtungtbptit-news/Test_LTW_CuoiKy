import express from 'express';
import { verifyToken, requireRole } from '../middlewares/auth.middleware.js';
import {
  createGuestContact,
  createRepairRequest,
  getRepairs,
  updateRepairStatus
} from '../controllers/repair.controller.js';

const router = express.Router();

router.post('/contact', createGuestContact);
router.get('/', verifyToken, getRepairs);
router.post('/', verifyToken, requireRole('tenant'), createRepairRequest);
router.patch('/:id/status', verifyToken, requireRole('landlord'), updateRepairStatus);

export default router;