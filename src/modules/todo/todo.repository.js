const todoModel = require("./todo.entity");

function todoRepository() {
  return {
    getTodos: () => todoModel.find(),
    getTodoByID: (id) => todoModel.findById(id),
    createTodo: (payload) => todoModel.create(payload),
    updateTodo: (id, payload) => todoModel.findByIdAndUpdate(id, payload, { new: true }),
    deleteTodo: (id) => todoModel.findByIdAndDelete(id),
    clearTodos: () => todoModel.deleteMany(),
  };
}

module.exports = todoRepository();
