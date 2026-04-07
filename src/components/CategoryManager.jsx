import React, { useState } from "react";

function CategoryManager({
  categories,
  defaultCategory,
  onAddCategory,
  onDeleteCategory,
  onDefaultChange,
}) {
  const [newCategory, setNewCategory] = useState("");

  const handleAdd = () => {
    const trimmed = newCategory.trim();
    if (!trimmed) return;
    if (categories.some((c) => c === trimmed)) return;

    onAddCategory(trimmed);
    setNewCategory("");
  };

  //Follow-up: remove this section of code, not needed
  //const handleDelete = (categoryToDelete) => {
  //  onDeleteCategory(categoryToDelete);
  //};

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        padding: "12px",
        border: "1px solid #ddd",
        borderRadius: "4px",
        maxWidth: "400px",
      }}
    >
      <h3 style={{ fontSize: "16px", margin: "0 0 8px" }}>Manage Categories</h3>

      {/* Add new category */}
      <div
        style={{
          display: "flex",
          gap: "8px",
        }}
      >
        <input
          type="text"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          placeholder="New category"
          style={{
            padding: "6px 10px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            flex: 1,
          }}
        />
        <button
          type="button"
          onClick={handleAdd}
          style={{
            padding: "6px 10px",
            border: "1px solid #007bff",
            borderRadius: "4px",
            backgroundColor: "#007bff",
            color: "white",
          }}
        >
          Add
        </button>
      </div>

      {/* List of categories with delete buttons */}
      <div>
        {categories.map((category) => (
          <div
            key={category}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "4px 8px",
              border: "1px solid #eee",
              borderRadius: "4px",
              fontSize: "14px",
            }}
          >
            <span
              style={{
                fontWeight: category === defaultCategory ? "bold" : "normal",
              }}
            >
              {category}
            </span>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <label
                style={{
                  fontSize: "12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <input
                  type="checkbox"
                  checked={category === defaultCategory}
                  onChange={() => onDefaultChange(category)}
                  style={{ margin: "0" }}
                />
                Default
              </label>
              <button
                type="button"
                onClick={() => onDeleteCategory(category)}
                style={{
                  padding: "2px 6px",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  fontSize: "12px",
                  backgroundColor: "#f0f0f0",
                  color: "#333",
                  cursor: "pointer",
                }}
                disabled={category === "Other"} // or whatever you want to protect
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryManager;
