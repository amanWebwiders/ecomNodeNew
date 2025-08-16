const productRepo = require('./product.repository');

class ProductService {
  async createProduct(data, user) {
    if (user.role !== 'seller' && user.role !== 'admin') throw new Error('Access denied');
    data.owner = user.id;
    return productRepo.create(data);
  }

  async updateProduct(id, data, user) {
    const product = await productRepo.findById(id);
    if (!product) throw new Error('Product not found');
    if (user.role === 'admin' || (user.role === 'seller' && product.owner.equals(user.id))) {
      return productRepo.update(id, data);
    }
    throw new Error('Access denied');
  }

  async deleteProduct(id, user) {
    const product = await productRepo.findById(id);
    if (!product) throw new Error('Product not found');
    if (user.role === 'admin' || (user.role === 'seller' && product.owner.equals(user.id))) {
      return productRepo.delete(id);
    }
    throw new Error('Access denied');
  }

  async getProducts(user) {
    if (user.role === 'admin') return productRepo.findAll();
    if (user.role === 'seller') return productRepo.findByOwner(user.id);
    return productRepo.findAll();
  }
}

module.exports = new ProductService();
