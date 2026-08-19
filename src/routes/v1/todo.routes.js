const express = require("express");

const todo = require("../../controllers/todo.controller");
const { createTodos, getTodos } = todo;

const todoRouter = express.Router();

todoRouter.get("/", getTodos);

todoRouter.post("/", createTodos);

module.exports = todoRouter;
