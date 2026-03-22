import { useState, useCallback, useMemo } from "react";

const FILTER_MAP = {
  All: () => true,
  Active: (task) => !task.completed,
  Completed: (task) => task.completed,
};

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

function useTasks() {
  const [tasks, setTasks] = useState(getInitialTasks);
  const [filter, setFilter] = useState("All");
  const [searchText, setSearchText] = useState("");

  // Save to localStorage whenever tasks change
  useMemo(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = useCallback((text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTasks((prev) => [...prev, newTask]);
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const editTask = useCallback((id, newText) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, text: newText } : task)),
    );
  }, []);

  // Filter + search
  const filteredTasks = useMemo(() => {
    return tasks
      .filter(FILTER_MAP[filter])
      .filter((task) =>
        task.text.toLowerCase().includes(searchText.toLowerCase()),
      );
  }, [tasks, filter, searchText]);

  return {
    tasks: filteredTasks,
    addTask,
    toggleTask,
    deleteTask,
    editTask,
    filter,
    setFilter,
    searchText,
    setSearchText,
    filterNames: Object.keys(FILTER_MAP),
  };
}

export default useTasks;
