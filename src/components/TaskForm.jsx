import React, { useState, useRef, useEffect } from "react";

function TaskForm({ onAddTask, categories, defaultCategory }) {
  const [input, setInput] = useState("");
  const [category, setCategory] = useState(defaultCategory);
  const categoryRef = useRef();
  const inputRef = useRef();
  const [touchedCategory, setTouchedCategory] = useState(false);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    setCategory(defaultCategory);
  }, [defaultCategory]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();

    if (!trimmed) return;

    if (!category) {
      setTouchedCategory(true);
      categoryRef.current?.focus(); //focus the category drop-down
      return;
    }

    setTouchedCategory(false);

    onAddTask(trimmed, category);
    setInput("");
    setCategory(defaultCategory);
    inputRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: "100%" }}>
      {/* Input + Add button, centered inside the parent */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          width: "100%",
          marginBottom: "12px",
        }}
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task"
          style={{
            padding: "10px",
            flex: 1, // fills available space
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 15px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
          }}
        >
          Add Task
        </button>
      </div>

      {/* Category row: * left of dropdown, all inside 100% width */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "4px",
          width: "100%",
          marginBottom: "12px",
        }}
      >
        {touchedCategory && !category && (
          <span
            style={{
              fontSize: "14px",
              color: "red",
            }}
          >
            *
          </span>
        )}
        <select
          ref={categoryRef}
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            if (touchedCategory && e.target.value) {
              setTouchedCategory(false);
            }
          }}
          style={{
            padding: "4px 8px",
            border: "1px solid #007bff",
            borderRadius: "4px",
            width: "100%",
          }}
        >
          <option value="" disabled hidden>
            Select Category
          </option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>
    </form>
  );
}

export default TaskForm;
