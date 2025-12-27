const AppError = require("../../utils/AppError");
const todoRepository = require("./todo.repository");

function todoService() {
  return {
    getTodos: async () => {
      return todoRepository.getTodos();
    },

    getTodoByID: async (id) => {
      const todo = await todoRepository.getTodoByID(id);
      if (!todo) throw new AppError(404, "Todo not found");
      return todo;
    },

    createTodo: async (payload) => {
      return todoRepository.createTodo(payload);
    },

    updateTodo: async (id, payload) => {
      const updated = await todoRepository.updateTodo(id, payload);
      if (!updated) throw new AppError(404, "Todo not found");
      return updated;
    },

    deleteTodo: async (id) => {
      const deleted = await todoRepository.deleteTodo(id);
      if (!deleted) throw new AppError(404, "Todo not found");
      return deleted;
    },

    clearTodos: async () => {
      return todoRepository.clearTodos();
    },
  };
}

module.exports = todoService();
