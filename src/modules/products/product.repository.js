const Product = require('./product.model');

class ProductRepository {
  async create(data) { return Product.create(data); }
  async findById(id) { return Product.findById(id); }
  async findAll() { return Product.find(); }
  async update(id, data) { return Product.findByIdAndUpdate(id, data, { new: true }); }
  async delete(id) { return Product.findByIdAndDelete(id); }
  async findByOwner(ownerId) { return Product.find({ owner: ownerId }); }
}

module.exports = new ProductRepository();
