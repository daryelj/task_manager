import { useState, useCallback, useMemo, useEffect } from "react";

const DEFAULT_CATEGORIES = ["Other"];
const DEFAULT_TASKS = [];

// Example: [ filterName ] → predicate function
const FILTER_MAP = {
  All: () => true,
  Active: (task) => !task.completed,
  Completed: (task) => task.completed,
};

export function useTasks() {
  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem("categories");
    if (!saved) return DEFAULT_CATEGORIES;
    try {
      return JSON.parse(saved);
    } catch {
      return DEFAULT_CATEGORIES;
    }
  });

  // Load defaultCategory from localStorage, default to "Other"
  const [defaultCategory, setDefaultCategory] = useState(() => {
    const saved = localStorage.getItem("defaultCategory");
    if (!saved) return "Other";
    return saved;
  });

  // Save defaultCategory to localStorage whenever it changes
  const updateDefaultCategory = (name) => {
    setDefaultCategory(name);
    localStorage.setItem("defaultCategory", name);
  };

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    if (!saved) return DEFAULT_TASKS;
    try {
      return JSON.parse(saved);
    } catch {
      return DEFAULT_TASKS;
    }
  });

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    } catch (error) {
      console.error("Failed to save tasks to localStorage:", error);
    }
  }, [tasks]);

  // Filters
  const [filter, setFilter] = useState("All");
  const [searchText, setSearchText] = useState("");

  // Save categories to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("categories", JSON.stringify(categories));
    } catch (error) {
      console.error("Failed to save categories to localStorage:", error);
    }
  }, [categories]);

  const addTask = useCallback(
    (text, category) => {
      const actualCategory = category || "Other";
      const newTask = {
        id: Date.now(),
        text,
        completed: false,
        dueDate: null,
        category: actualCategory,
        order: tasks.length, // 👈 uses tasks.length
      };
      setTasks((prev) => [...prev, newTask]);
    },
    [tasks],
  );

  const addCategory = useCallback((name) => {
    setCategories((prev) => {
      const next = [...prev, name];
      localStorage.setItem("categories", JSON.stringify(next));
      return next;
    });
  }, []);

  const deleteCategory = useCallback((name) => {
    setCategories((prev) => {
      const next = prev.filter((c) => c !== name);
      localStorage.setItem("categories", JSON.stringify(next));
      return next;
    });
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

  const editTask = useCallback((id, newText, category) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, text: newText, category: category ?? task.category }
          : task,
      ),
    );
  }, []);

  // Filter + search
  const filteredTasks = useMemo(() => {
    const search = (searchText || "").toLowerCase();
    return tasks.filter(FILTER_MAP[filter]).filter((task) => {
      const text = (task.text || "").toLowerCase();
      if (!search) return true;
      return text.includes(search);
    });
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
    defaultCategory,
    setDefaultCategory: updateDefaultCategory,
    categories,
    addCategory,
    deleteCategory,
  };
}

export default useTasks;
