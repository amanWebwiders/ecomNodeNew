const Coupon = require('./coupon.model');

class CouponService {
  async applyCoupon(code, total) {
    const coupon = await Coupon.findOne({ code });
    if (!coupon || coupon.expiryDate < new Date()) {
      throw new Error('Invalid or expired coupon');
    }
    const newTotal = total - (total * coupon.discountPercent / 100);
    return { newTotal, discountPercent: coupon.discountPercent };
  }
}

module.exports = new CouponService();
