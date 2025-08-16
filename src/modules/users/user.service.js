const jwt = require('jsonwebtoken');
const { secret, expiresIn } = require('../../config/jwt');
const userRepo = require('./user.repository');

class UserService {
  async register(data) {
    if (await userRepo.findByEmail(data.email)) {
      throw new Error('Email already exists');
    }
    const user = await userRepo.create(data);
    return this._generateToken(user);
  }

  async login({ email, password }) {
    const user = await userRepo.findByEmail(email);
    if (!user || !(await user.comparePassword(password))) {
      throw new Error('Invalid credentials');
    }
    return this._generateToken(user);
  }

  _generateToken(user) {
    const payload = { id: user._id, role: user.role, email: user.email };
    const token = jwt.sign(payload, secret, { expiresIn });
    return { token, user: { id: user._id, name: user.name, email: user.email, role: user.role } };
  }
}

module.exports = new UserService();
