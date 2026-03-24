import React from "react";
import TodoItem from "./TodoItem";

const TodoList = ({
  liststate,
  todos,
  onDelete,
  onToggle,
  editTitle,
  setEditTitle,
  updateState,
  setUpdateState,
  onEdit,
  updateTitle,
}) => {
  return (
    <>
      <h2>{liststate}</h2>
      <ul>
        {todos.map(function (todo) {
          return (
            <TodoItem
              key={todo.id}
              todo={todo}
              onDelete={onDelete}
              onToggle={onToggle}
              onEdit={onEdit}
              updateState={updateState}
              editTitle={editTitle}
              setEditTitle={setEditTitle}
              updateTitle={updateTitle}
              setUpdateState={setUpdateState}
            />
          );
        })}
      </ul>
    </>
  );
};

export default TodoList;
