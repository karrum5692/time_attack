import React from "react";

const TodoItem = ({
  todo,
  onDelete,
  onToggle,
  onEdit,
  editTitle,
  setEditTitle,
  updateState,
  setUpdateState,
  updateTitle,
}) => {
  const isEdit = updateState === todo.id;
  return (
    <div>
      {isEdit ? (
        <>
          <li>
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />
          </li>
          <button onClick={() => updateTitle(todo.id)}>저장</button>
          <button onClick={() => setUpdateState(null)}>취소</button>
        </>
      ) : (
        <>
          <li>{todo.title}</li>
          <li>{todo.createdAt}</li>

          <button onClick={() => onToggle(todo.id)}>
            {todo.completed ? "취소" : "완료"}
          </button>
          <button onClick={() => onEdit(todo.id, todo.title)}>수정</button>
          <button onClick={() => onDelete(todo.id)}>삭제</button>
        </>
      )}
    </div>
  );
};

export default TodoItem;
