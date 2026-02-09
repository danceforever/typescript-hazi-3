// src/index.ts
import { TodoList } from "./services/todoList.js";
import { TodoItem } from "./models/todoItem.js";


const todoList = new TodoList<string>();

todoList.addItem("Első feladat");
todoList.addItem("Második feladat");

console.log("Összes feladat:", todoList.listItems());

todoList.deleteItem(1);
console.log("Feladatok törlés után:", todoList.listItems());
