const express = require('express');
const ctrl = require('../modules/products/product.controller');
const { isAuthenticated } = require('../middlewares/auth');
const router = express.Router();

router.post('/', isAuthenticated, ctrl.create);
router.put('/:id', isAuthenticated, ctrl.update);
router.delete('/:id', isAuthenticated, ctrl.delete);
router.get('/', isAuthenticated, ctrl.list);

module.exports = router;
