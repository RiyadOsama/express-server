const AppError = require("../../utils/AppError");
const userRepository = require("./user.repository");

function userService() {
  return {
    getUsers: async () => {
      return userRepository.getUsers();
    },

    getUserByID: async (id) => {
      const User = await userRepository.getUserByID(id);
      if (!User) throw new AppError(404, "User not found");
      return User;
    },

    getUserByEmail: async (filters) => {
      const User = await userRepository.getUserByEmail(filters);
      if (!User) throw new AppError(404, "User not found");
      return User;
    },

    createUser: async (payload) => {
      return userRepository.createUser(payload);
    },

    updateUser: async (id, payload) => {
      const updated = await userRepository.updateUser(id, payload);
      if (!updated) throw new AppError(404, "User not found");
      return updated;
    },

    deleteUser: async (id) => {
      const deleted = await userRepository.deleteUser(id);
      if (!deleted) throw new AppError(404, "User not found");
      return deleted;
    },

    clearUsers: async () => {
      return userRepository.clearUsers();
    },
  };
}

module.exports = userService();
