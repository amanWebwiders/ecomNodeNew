const couponService = require('./coupon.service');

exports.applyCoupon = async (req, res) => {
  try {
    const { code, total } = req.body;
    const result = await couponService.applyCoupon(code, total);
    res.json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
