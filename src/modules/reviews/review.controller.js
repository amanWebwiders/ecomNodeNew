const reviewService = require('./review.service');

exports.postReview = async (req, res) => {
  try {
    const review = await reviewService.postReview(req.user, req.body);
    res.json(review);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getReviews = async (req, res) => {
  try {
    const reviews = await reviewService.getReviews(req.params.productId);
    res.json(reviews);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
