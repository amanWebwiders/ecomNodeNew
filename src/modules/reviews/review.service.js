const reviewRepo = require('./review.repository');

class ReviewService {
  async postReview(user, { productId, rating, comment }) {
    return reviewRepo.create({ productId, user: user.id, rating, comment });
  }
  async getReviews(productId) {
    return reviewRepo.findByProduct(productId);
  }
}

module.exports = new ReviewService();
