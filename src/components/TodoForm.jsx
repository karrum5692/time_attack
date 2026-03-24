import React from "react";

const TodoForm = ({ todos, setTodos, title, setTitle }) => {
  return (
    <>
      <form
        onSubmit={function (e) {
          e.preventDefault();

          if (title.trim() == "") {
            return alert("할 일을 입력해주세요");
          }
          const newTodos = [
            ...todos,
            {
              id: Date.now(),
              title,
              completed: false,
              createdAt: new Date().toLocaleString(),
            },
          ];

          setTodos(newTodos);

          setTitle("");
        }}
      >
        <input
          type="text"
          placeholder="할일 입력..."
          value={title}
          onChange={(t) => setTitle(t.target.value)}
        />
        <button type="submit">제출</button>
      </form>
    </>
  );
};

export default TodoForm;
