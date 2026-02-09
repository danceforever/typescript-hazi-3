import { TodoItem } from "../models/todoItem.js";

export class TodoList<T> {
  private items: Map<number, TodoItem<T>> = new Map();
  private nextId = 1;

  addItem(content: T): TodoItem<T> {
    const item = new TodoItem(this.nextId++, content);
    this.items.set(item.id, item);
    console.log(`Feladat hozzáadva: ${item.id}`);
    return item;
  }

  deleteItem(id: number): boolean {
    return this.items.delete(id);
  }

  listItems(): TodoItem<T>[] {
    return Array.from(this.items.values());
  }
}

