import React, { useState } from "react";

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState("");
  const handleEdit = () => {
    setIsEditing(true);
    setEditText(task.text);
  };

  const handleSave = () => {
    if (editText.trim() !== "") {
      onEdit(task.id, editText.trim());
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      setEditText(task.text);
      setIsEditing(false);
    }
  };

  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 12px",
        margin: "4px 0",
        border: "1px solid #ddd",
        borderRadius: "4px",
        textDecoration: task.completed ? "line-through" : "none",
      }}
    >
      <label
        style={{
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
        }}
      >
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          style={{ marginRight: "8px" }}
        />
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyPress={handleKeyPress}
            style={{
              padding: "4px 8px",
              border: "1px solid #007bff",
              borderRadius: "4px",
              minWidth: "150px",
            }}
            autoFocus
          />
        ) : (
          <span>
            {task.text}, [{task.category}]
          </span>
        )}
      </label>

      <div>
        {!isEditing && (
          <button
            onClick={handleEdit}
            style={{
              padding: "4px 8px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "4px",
              marginRight: "6px",
              cursor: "pointer",
            }}
          >
            Edit
          </button>
        )}
        <button
          onClick={() => onDelete(task.id)}
          style={{
            padding: "4px 8px",
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
