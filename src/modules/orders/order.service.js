const orderRepo = require('./order.repository');
const productRepo = require('../products/product.repository');

class OrderService {
  async placeOrder(user, items) {
    let totalAmount = 0, totalItems = 0;
    const orderItems = [];
    for (const { product: productId, quantity } of items) {
      const product = await productRepo.findById(productId);
      if (!product || product.stock < quantity) {
        throw new Error(`Insufficient stock for product: ${product?.name || productId}`);
      }
      product.stock -= quantity;
      await product.save();
      if (product.stock < 5) console.log(`Low stock alert: ${product.name}`);
      orderItems.push({ product: productId, quantity, price: product.price });
      totalAmount += product.price * quantity;
      totalItems += quantity;
    }
    const order = await orderRepo.create({ user: user.id, items: orderItems, totalAmount });
    return { totalItems, totalAmount, order };
  }

  async getOrders(user) {
    if (user.role === 'admin' || user.role === 'seller') return orderRepo.findAll();
    return orderRepo.findByUser(user.id);
  }
}

module.exports = new OrderService();
