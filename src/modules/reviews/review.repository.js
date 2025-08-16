const Review = require('./review.model');

class ReviewRepository {
  async create(data) { return Review.create(data); }
  async findByProduct(productId) { return Review.find({ productId }); }
}

module.exports = new ReviewRepository();
