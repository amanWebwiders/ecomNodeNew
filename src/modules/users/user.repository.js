const User = require('./user.model');

class UserRepository {
  async findByEmail(email) {
    return User.findOne({ email });
  }
  async create(userData) {
    return User.create(userData);
  }
  async findById(id) {
    return User.findById(id);
  }
}

module.exports = new UserRepository();
