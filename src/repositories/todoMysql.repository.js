//mysql.exec (select * from todo )

class TodoMySqlRepository {
  insert(todoText) {
    // MySQL INSERT query
  }
  getAll() {
    // MySQL: SELECT * FROM todo
  }
  get(id) {
    // MySQL: SELECT * FROM todo WHERE id = ?
  }
}
module.exports = TodoMySqlRepository;
