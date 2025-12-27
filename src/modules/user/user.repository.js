const userModel = require("./user.entity");

function userRepository() {
  return {
    getUsers: () => userModel.find().lean(),
    getUserByID: (id) => userModel.findById(id).lean(),
    getUserByEmail: (filters) => userModel.findOne(filters),
    createUser: (payload) => userModel.create(payload),
    updateUser: (id, payload) => userModel.findByIdAndUpdate(id, payload, { new: true }),
    deleteUser: (id) => userModel.findByIdAndDelete(id),
    clearUsers: () => userModel.deleteMany(),
  };
}

module.exports = userRepository();
