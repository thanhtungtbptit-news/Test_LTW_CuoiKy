const express = require('express');
const router = express.Router();
const { getTenants } = require('../controllers/user.controller');
const { protect, landlordOnly } = require('../middlewares/auth.middleware');

router.get('/tenants', protect, landlordOnly, getTenants);

module.exports = router;