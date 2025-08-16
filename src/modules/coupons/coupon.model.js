const mongoose = require('mongoose');

const CouponSchema = new mongoose.Schema({
  code: { type: String, unique: true },
  discountPercent: Number,
  expiryDate: Date
});

module.exports = mongoose.model('Coupon', CouponSchema);
