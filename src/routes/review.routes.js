const express = require('express');
const ctrl = require('../modules/reviews/review.controller');
const { isAuthenticated } = require('../middlewares/auth');
const router = express.Router();

router.post('/', isAuthenticated, ctrl.postReview);
router.get('/:productId', ctrl.getReviews);

module.exports = router;
