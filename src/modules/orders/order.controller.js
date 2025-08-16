const orderService = require('./order.service');

exports.placeOrder = async (req, res) => {
  try {
    const summary = await orderService.placeOrder(req.user, req.body.items);
    res.json(summary);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getOrders = async (req, res) => {
  try {
    const orders = await orderService.getOrders(req.user);
    res.json(orders);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
