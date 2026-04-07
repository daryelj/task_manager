function CategoryFilterBar({ categoryFilter, onCategoryChange, categories }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "8px",
        width: "100%",
      }}
    >
      <span
        style={{
          fontSize: "14px",
          fontWeight: "500",
          whiteSpace: "nowrap",
          alignSelf: "center",
        }}
      >
        Category:
      </span>
      <select
        value={categoryFilter}
        onChange={(e) => onCategoryChange(e.target.value)}
        style={{
          padding: "6px 10px",
          border: "1px solid #ccc",
          borderRadius: "4px",
          flex: 1,
        }}
      >
        <option value="All">All</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CategoryFilterBar;
