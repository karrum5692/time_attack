import { useState } from "react";
import "./App.css";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const [editTitle, setEditTitle] = useState("");
  const [updateState, setUpdateState] = useState(null);

  function onDelete(id) {
    setTodos(
      todos.filter(function (todo) {
        return todo.id !== id;
      })
    );
  }

  function onToggle(id) {
    setTodos(
      todos.map(function (todo) {
        if (todo.id === id) {
          return { ...todo, completed: !todo.completed };
        }
        return todo;
      })
    );
  }

  function onEdit(id, cTitle) {
    setUpdateState(id);
    setEditTitle(cTitle);
  }

  function updateTitle(id) {
    setTodos(
      todos.map(function (todo) {
        if (todo.id === id) {
          return { ...todo, title: editTitle };
        }
        return todo;
      })
    );
    setUpdateState(null);
  }

  return (
    <>
      <TodoForm
        todos={todos}
        setTodos={setTodos}
        title={title}
        setTitle={setTitle}
      />

      <TodoList
        liststate="할일 목록"
        todos={todos.filter((t) => t.completed === false)}
        onDelete={onDelete}
        onToggle={onToggle}
        onEdit={onEdit}
        updateState={updateState}
        editTitle={editTitle}
        setEditTitle={setEditTitle}
        updateTitle={updateTitle}
        setUpdateState={setUpdateState}
      />

      <TodoList
        liststate="완료 목록"
        todos={todos.filter((t) => t.completed === true)}
        onDelete={onDelete}
        onToggle={onToggle}
        onEdit={onEdit}
        updateState={updateState}
        editTitle={editTitle}
        setEditTitle={setEditTitle}
        updateTitle={updateTitle}
        setUpdateState={setUpdateState}
      />
    </>
  );
}

export default App;
