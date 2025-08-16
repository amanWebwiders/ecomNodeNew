const Order = require('./order.model');

class OrderRepository {
  async create(data) { return Order.create(data); }
  async findByUser(userId) { return Order.find({ user: userId }); }
  async findAll() { return Order.find(); }
}

module.exports = new OrderRepository();
