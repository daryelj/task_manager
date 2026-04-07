import React, { useMemo, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import CategoryFilterBar from "./components/CategoryFilterBar";
import SearchBar from "./components/SearchBar";
import useTasks from "./hooks/useTasks";
import CategoryManager from "./components/CategoryManager";

const FILTER_MAP = {
  All: () => true,
  Active: (task) => !task.completed,
  Completed: (task) => task.completed,
};
function App() {
  const {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    editTask,
    filter,
    setFilter,
    searchText,
    setSearchText,
    filterNames,
    categories,
    defaultCategory,
    setDefaultCategory,
    addCategory,
    deleteCategory,
  } = useTasks();

  const [categoryFilter, setCategoryFilter] = useState("All");
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  //const { categories } = useTasks();

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesStatus = FILTER_MAP[filter](task);
      const matchesCategory =
        categoryFilter === "All" || task.category === categoryFilter;
      return matchesStatus && matchesCategory;
    });
  }, [tasks, filter, categoryFilter]);

  const handleAddCategory = (name) => {
    addCategory(name);
  };
  const handleDeleteCategory = (name) => {
    deleteCategory(name);
  };

  const handleDefaultChange = (name) => {
    setDefaultCategory(name);
  };

  return (
    <>
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center", // centers all children horizontally
          padding: "20px",
          fontFamily: "sans-serif",
        }}
      >
        <h1>Task Manager</h1>

        {/* One container for all three top controls, in the right order */}
        <div
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            marginBottom: "12px",
          }}
        >
          {/* 1. TaskForm first */}
          <TaskForm
            onAddTask={addTask}
            categories={categories}
            defaultCategory={defaultCategory}
          />

          <div
            style={{
              height: "1px",
              background: "#ccc",
              width: "100%",
              marginBottom: "12px",
            }}
          />

          {/* 2. FilterBar second */}
          <FilterBar
            filter={filter}
            filterNames={filterNames}
            onChange={setFilter}
          />

          {/* Category filter + “Manage” button */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <CategoryFilterBar
              categoryFilter={categoryFilter}
              onCategoryChange={setCategoryFilter}
              categories={categories}
            />
            <button
              type="button"
              onClick={() => setShowCategoryManager((prev) => !prev)}
              style={{
                padding: "4px 8px",
                fontSize: "12px",
                border: "1px solid #007bff",
                borderRadius: "4px",
                backgroundColor: "#007bff",
                color: "white",
                cursor: "pointer",
              }}
            >
              Manage Categories
            </button>
          </div>

          {/* Conditionally show manage categories */}
          {showCategoryManager && (
            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  maxWidth: "700px",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                  padding: "12px",
                  backgroundColor: "#f9f9f9",
                  width: "100%",
                }}
              >
                <CategoryManager
                  categories={categories}
                  defaultCategory={defaultCategory}
                  onDefaultChange={handleDefaultChange}
                  onAddCategory={handleAddCategory}
                  onDeleteCategory={handleDeleteCategory}
                />
              </div>
            </div>
          )}

          <div
            style={{
              height: "1px",
              background: "#ccc",
              width: "100%",
              marginBottom: "12px",
            }}
          />

          {/* 3. SearchBar last */}
          <SearchBar
            value={searchText}
            onChange={setSearchText}
            style={{ flex: 1 }}
          />
        </div>
      </div>

      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            maxWidth: "700px",
            width: "100%",
          }}
        >
          <TaskList
            tasks={filteredTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
            categories={categories}
          />
        </div>
      </div>
    </>
  );
}

export default App;
