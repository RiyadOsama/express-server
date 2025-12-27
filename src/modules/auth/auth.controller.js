const authService = require("./auth.service");

function authController() {
  return {
    register: async (req, res) => {
      const newUser = await authService.register(req.body);
      newUser.password = undefined;
      res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: newUser,
      });
    },

    login: async (req, res) => {
      const { email, password } = req.body;
      const token = await authService.login(email, password);
      res.status(200).json({
        success: true,
        message: "User logged successfully",
        data: token,
      });
    },
  };
}

module.exports = authController();
