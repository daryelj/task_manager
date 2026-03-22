import React from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import SearchBar from "./components/SearchBar";
import useTasks from "./hooks/useTasks";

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
  } = useTasks();

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Task Manager</h1>
      <TaskForm onAddTask={addTask} />

      <FilterBar
        filter={filter}
        filterNames={filterNames}
        onChange={setFilter}
      />

      <SearchBar value={searchText} onChange={setSearchText} />

      <TaskList
        tasks={tasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </div>
  );
}

export default App;
