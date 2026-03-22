import React, { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import SearchBar from "./components/SearchBar";
const getInitialTasks = () => {
  const saved = localStorage.getItem("tasks");
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (error) {
      console.error("Failed to parse tasks from localStorage:", error);
    }
  }
  return [];
};
function App() {
  const [tasks, setTasks] = useState(getInitialTasks);
  const [filter, setFilter] = useState("All");
  const [searchText, setSearchText] = useState("");
  // Filter options
  const FILTER_MAP = {
    All: () => true,
    Active: (task) => !task.completed,
    Completed: (task) => task.completed,
  };

  const FILTER_NAMES = Object.keys(FILTER_MAP); // ["All", "Active", "Completed"]

  const filteredTasks = tasks
    .filter(FILTER_MAP[filter])
    .filter((task) =>
      task.text.toLowerCase().includes(searchText.toLowerCase()),
    );

  // Load tasks from localStorage on mount
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, text: newText } : task)),
    );
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Task Manager</h1>
      <TaskForm onAddTask={addTask} />

      <FilterBar
        filter={filter}
        filterNames={FILTER_NAMES}
        onChange={setFilter}
      />

      <SearchBar value={searchText} onChange={setSearchText} />

      <TaskList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </div>
  );
}

export default App;
