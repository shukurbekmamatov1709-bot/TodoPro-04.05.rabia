import { useState } from "react";
import Card from "./Card";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import FilterBar from "./FilterBar";

export interface Todo {
  id: string;
  value: string;
  done: boolean;
}

const TodoApp = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

 const [filter, setFilter] = useState<"All" | "Done" | "Active">("All");

  const addTodo = (value: string) => {
    const newTodo: Todo = { id: crypto.randomUUID(), value, done: false };

    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };


  const filtered = todos.filter((todo) => {
    if (filter === "All") return true;       // все
    if (filter === "Done") return todo.done; //  готовые
    if (filter === "Active") return !todo.done; // в процессе
    return true;
  });

  return (
    <div>
      <Card>
        <h1>Todo list</h1>
<FilterBar  filter={filter} onChangeFilter={setFilter} />
        <TodoForm onAddTodo={addTodo} />
        <TodoList todos={filtered} onToggle={toggleTodo} />
      </Card>
    </div>
  );
};

export default TodoApp;
