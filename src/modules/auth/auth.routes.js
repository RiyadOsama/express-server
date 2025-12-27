const authController = require("./auth.controller");

const router = require("express").Router();

// POST /auth/register
router.post("/register", authController.register);

// POST /auth/login
router.post("/login", authController.login);

module.exports = router;
