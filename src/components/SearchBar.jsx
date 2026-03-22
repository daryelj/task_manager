import React from "react";

function SearchBar({ value, onChange }) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search tasks..."
        style={{
          padding: "8px 10px",
          width: "300px",
          borderRadius: "4px",
          border: "1px solid #ced4da",
        }}
      />
    </div>
  );
}

export default SearchBar;
