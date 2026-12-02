import express from 'express';
import { verifyToken, requireRole } from '../middlewares/auth.middleware.js';
import { getRooms, getRoomById, createRoom, updateRoom, deleteRoom } from '../controllers/room.controller.js';

const router = express.Router();

router.get('/', getRooms);
router.get('/:id', getRoomById);
router.post('/', verifyToken, requireRole('landlord'), createRoom);
router.put('/:id', verifyToken, requireRole('landlord'), updateRoom);
router.delete('/:id', verifyToken, requireRole('landlord'), deleteRoom);

export default router;