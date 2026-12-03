import User from '../models/User.model.js';

// GET /api/users/tenants - Lấy danh sách tài khoản người thuê
export const getTenants = async (req, res, next) => {
  try {
    const tenants = await User.find({ role: 'tenant' })
      .select('-password')
      .sort({ createdAt: -1 });
    res.status(200).json({ data: tenants });
  } catch (err) {
    next(err);
  }
};