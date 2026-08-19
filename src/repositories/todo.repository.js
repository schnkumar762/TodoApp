const todos = [];

class TodoRepository {
  insert(todoText) {
    todos.push({ id: todos.length, text: todoText });
  }
  getAll() {
    return todos;
  }
}

module.exports = TodoRepository;
