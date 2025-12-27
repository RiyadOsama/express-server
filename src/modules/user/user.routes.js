const userController = require("./user.controller");
const router = require("express").Router();

// GET /users
router.get("/", userController.getUsers);

// GET /users/:id
router.get("/:id", userController.getUserByID);

// POST /users
router.post("/", userController.createUser);

// PATCH /users/:id
router.patch("/:id", userController.updateUser);

// DELETE /users
router.delete("/", userController.clearUsers);

// DELETE /users/:id
router.delete("/:id", userController.deleteUser);

module.exports = router;
