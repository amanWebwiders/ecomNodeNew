const express = require('express');
const ctrl = require('../modules/orders/order.controller');
const { isAuthenticated } = require('../middlewares/auth');
const router = express.Router();

router.post('/', isAuthenticated, ctrl.placeOrder);
router.get('/', isAuthenticated, ctrl.getOrders);

module.exports = router;
