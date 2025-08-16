const express = require('express');
const ctrl = require('../modules/coupons/coupon.controller');
const router = express.Router();

router.post('/apply-coupon', ctrl.applyCoupon);

module.exports = router;
