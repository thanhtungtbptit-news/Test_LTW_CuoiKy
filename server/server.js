import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './src/config/db.js';
import { verifyToken, requireRole } from './src/middlewares/auth.middleware.js';
import { errorHandler } from './src/middlewares/error.middleware.js';


import authRoutes from './src/routes/auth.routes.js';
import roomRoutes from './src/routes/room.routes.js';
import contractRoutes from './src/routes/contract.routes.js';
import invoiceRoutes from './src/routes/invoice.routes.js';
import repairRoutes from './src/routes/repair.routes.js';


import Hostel from './src/models/Hostel.model.js';
import User from './src/models/User.model.js';

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/contracts', contractRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/repairs', repairRoutes);


app.get('/api/users/tenants', verifyToken, requireRole('landlord'), async (req, res, next) => {
  try {
    const tenants = await User.find({ role: 'tenant' }).select('-password');
    res.status(200).json({ data: tenants });
  } catch (err) { next(err); }
});

app.get('/api/hostels', async (req, res, next) => {
  try {
    const hostels = await Hostel.find();
    res.status(200).json({ data: hostels });
  } catch (err) { next(err); }
});

// Middleware xử lý lỗi tập trung
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});