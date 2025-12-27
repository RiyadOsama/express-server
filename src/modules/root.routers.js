const router = require("express").Router();
const API_PATH = require("../constants/api-path");
const todoRoutes = require("./todo/todo.routes");
const userRoutes = require("./user/user.routes");
const authRoutes = require("./auth/auth.routes");
const authenticate = require("../middlewares/authenticate.middleware");
const authorize = require("../middlewares/authorize.middleware");
const ROLE = require("../constants/role");

router.use(API_PATH.TODOS, authenticate, todoRoutes);
router.use(API_PATH.USERS, authenticate, authorize(ROLE.ADMIN), userRoutes);
router.use(API_PATH.AUTH, authRoutes);

module.exports = router;
