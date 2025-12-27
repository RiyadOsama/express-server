const todoService = require("./todo.service");

function todoController() {
  return {
    getTodos: async (req, res) => {
      const todos = await todoService.getTodos();
      res.status(200).json(todos);
    },

    getTodoByID: async (req, res) => {
      const todo = await todoService.getTodoByID(req.params.id);
      res.status(200).json(todo);
    },

    createTodo: async (req, res) => {
      const todo = await todoService.createTodo(req.body);
      res.status(201).json(todo);
    },

    updateTodo: async (req, res) => {
      const todo = await todoService.updateTodo(req.params.id, req.body);
      res.status(200).json(todo);
    },

    deleteTodo: async (req, res) => {
      await todoService.deleteTodo(req.params.id);
      res.status(200).json({ message: "Todo deleted" });
    },

    clearTodos: async (req, res) => {
      await todoService.clearTodos();
      res.status(200).json({ message: "All cleared" });
    },
  };
}

module.exports = todoController();
