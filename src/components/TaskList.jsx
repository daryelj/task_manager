import React, { useState } from "react";

function TaskList({ tasks, onToggle, onDelete, onEdit, categories }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [editCategory, setEditCategory] = useState("");

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
    setEditCategory(task.category || "");
  };

  const saveEdit = (taskId) => {
    onEdit(taskId, editText.trim(), editCategory);
    setEditingId(null);
    setEditText("");
    setEditCategory("");
  };

  return (
    <div style={{ width: "100%", maxWidth: "700px", margin: "0 auto" }}>
      {tasks.map((task) => (
        <div
          key={task.id}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "8px",
            padding: "8px 12px",
            border: "1px solid #ddd",
            borderRadius: "6px",
            marginBottom: "8px",
          }}
        >
          <div style={{ flex: 1 }}>
            {editingId === task.id ? (
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                style={{
                  width: "96%",
                  padding: "4px 8px",
                  fontSize: "14px",
                  marginBottom: "4px",
                }}
              />
            ) : (
              <span
                style={{
                  textDecoration: task.completed ? "line-through" : "none",
                }}
              >
                {task.text}
              </span>
            )}

            {editingId === task.id ? (
              <select
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)}
                style={{
                  width: "100%",
                  padding: "4px 8px",
                  fontSize: "14px",
                }}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            ) : (
              <div style={{ fontSize: "12px", color: "#666" }}>
                Category: {task.category}
              </div>
            )}
          </div>

          <div style={{ display: "flex", gap: "6px" }}>
            {editingId === task.id ? (
              <>
                <button type="button" onClick={() => saveEdit(task.id)}>
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setEditText("");
                    setEditCategory("");
                  }}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    fontSize: "14px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                    style={{ margin: "0" }}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => startEdit(task)}
                  style={{
                    padding: "6px 10px",
                    backgroundColor: "#007bff", // blue for Edit
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(task.id)}
                  style={{
                    padding: "6px 10px",
                    backgroundColor: "#dc3545", // red for Delete
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
