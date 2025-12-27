const ROLE = require("../../constants/role");
const authorize = require("../../middlewares/authorize.middleware");
const todoController = require("./todo.controller");
const router = require("express").Router();

// GET /todos
router.get("/", authorize(ROLE.ADMIN, ROLE.USER), todoController.getTodos);

// GET /todos/:id
router.get("/:id", authorize(ROLE.ADMIN, ROLE.USER), todoController.getTodoByID);

// POST /todos
router.post("/", authorize(ROLE.ADMIN), todoController.createTodo);

// PATCH /todos/:id
router.patch("/:id", authorize(ROLE.ADMIN), todoController.updateTodo);

// DELETE /todos
router.delete("/", authorize(ROLE.ADMIN), todoController.clearTodos);

// DELETE /todos/:id
router.delete("/:id", authorize(ROLE.ADMIN), todoController.deleteTodo);

module.exports = router;
