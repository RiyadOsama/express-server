const bcrypt = require("bcrypt");
const userService = require("../user/user.service");
const AppError = require("../../utils/AppError");
const config = require("../../configs/env");
const jwt = require("jsonwebtoken");

function authService() {
  return {
    register: async ({ password, ...payload }) => {
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = { ...payload, password: hashedPassword };
      return userService.createUser(newUser);
    },

    login: async (email, password) => {
      const user = await userService.getUserByEmail({ email });

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) throw new AppError(404, "Invalid credentials");

      const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, config.JWT_SECRET, {
        expiresIn: config.JWT_EXPIRATION,
      });

      const userResponse = user.toObject();
      delete userResponse.password;

      return { user: userResponse, token };
    },
  };
}

module.exports = authService();
