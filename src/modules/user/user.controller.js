const userService = require("./user.service");

function userController() {
  return {
    getUsers: async (req, res) => {
      const users = await userService.getUsers();
      res.status(200).json(users);
    },

    getUserByID: async (req, res) => {
      const user = await userService.getUserByID(req.params.id);
      res.status(200).json(user);
    },

    createUser: async (req, res) => {
      const user = await userService.createUser(req.body);
      res.status(201).json(user);
    },

    updateUser: async (req, res) => {
      const user = await userService.updateUser(req.params.id, req.body);
      res.status(200).json(user);
    },

    deleteUser: async (req, res) => {
      await userService.deleteUser(req.params.id);
      res.status(200).json({ message: "User deleted" });
    },

    clearUsers: async (req, res) => {
      await userService.clearUsers();
      res.status(200).json({ message: "All cleared" });
    },
  };
}

module.exports = userController();
