import React from "react";

function FilterBar({ filter, filterNames, onChange }) {
  return (
    <div style={{ marginBottom: "16px" }}>
      {filterNames.map((name) => (
        <button
          key={name}
          onClick={() => onChange(name)}
          style={{
            marginRight: "6px",
            padding: "6px 10px",
            backgroundColor: filter === name ? "#007bff" : "#f8f9fa",
            color: filter === name ? "white" : "#212529",
            border: "1px solid #ced4da",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
