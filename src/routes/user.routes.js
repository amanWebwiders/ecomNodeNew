const express = require('express');
const ctrl = require('../modules/users/user.controller');
const router = express.Router();

router.post('/register', ctrl.register);
router.post('/login', ctrl.login);

module.exports = router;
