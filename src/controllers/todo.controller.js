function getTodos(req, res) {
  return res.json({ data: "hi" });
}
function createTodos(req, res) {
  return res.json({ data: "created to do" });
}
module.exports = { getTodos, createTodos };
