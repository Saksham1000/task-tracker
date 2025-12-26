import { useEffect, useMemo, useState } from "react";
import { taskService } from "./services/taskService";
import { useDebounce } from "./hooks/useDebounce";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Filters from "./components/Filters";

export default function App() {
  // Data
  const [tasks, setTasks] = useState([]);

  // UI states
  const [isAdding, setIsAdding] = useState(false);      
  const [editingTask, setEditingTask] = useState(null); 

  // filters / search / sort
  const [status, setStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("date");
  const debouncedSearch = useDebounce(search, 400);

  // Load tasks from mock API once on mount
  useEffect(() => {
    let mounted = true;
    taskService.getTasks().then((list) => {
      if (mounted) setTasks(list);
    });
    return () => (mounted = false);
  }, []);

  // Persist tasks whenever tasks state changes
  useEffect(() => {
    taskService.saveTasks(tasks);
  }, [tasks]);

  // Basic operations
  const saveTask = (task) => {
    setTasks((prev) => {
      const exists = prev.some((t) => t.id === task.id);
      if (exists) return prev.map((t) => (t.id === task.id ? task : t));
      return [...prev, task];
    });
    setEditingTask(null);
    setIsAdding(false);
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleStatus = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === "Done" ? "Pending" : "Done" } : t
      )
    );
  };

  const startEdit = (task) => {
    setEditingTask(task);
  };

  // Compose filtered, searched, sorted tasks (useMemo to avoid unnecessary recalculations)
  const visibleTasks = useMemo(() => {
    let out = [...tasks];

    // Filter by status
    if (status !== "All") {
      out = out.filter((t) => t.status === status);
    }

    // Search using debounced value
    if (debouncedSearch.trim()) {
      const s = debouncedSearch.trim().toLowerCase();
      out = out.filter((t) => t.title.toLowerCase().includes(s));
    }

    // Sort
    if (sort === "date") {
      out.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    } else {
      out.sort((a, b) => a.title.localeCompare(b.title));
    }

    return out;
  }, [tasks, status, debouncedSearch, sort]);

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsAdding(false);
        setEditingTask(null);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  // Close modal on backdrop click
  const handleModalBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      setIsAdding(false);
      setEditingTask(null);
    }
  };

  return (
    <div className="app">
      <div className="header">
        <h1>📋 Task Tracker</h1>
        <div>
          <button className="small-btn" onClick={() => setIsAdding(true)}>
            ➕ Add Task
          </button>
        </div>
      </div>

      <div className="card">
        <Filters
          status={status}
          setStatus={setStatus}
          search={search}
          setSearch={setSearch}
          sort={sort}
          setSort={setSort}
        />
      </div>

      {visibleTasks.length > 0 && (
        <div style={{ 
          marginBottom: "12px", 
          padding: "0 4px",
          fontSize: "0.9rem",
          color: "var(--muted)"
        }}>
          Showing {visibleTasks.length} task{visibleTasks.length !== 1 ? 's' : ''}
        </div>
      )}

      <TaskList
        tasks={visibleTasks}
        onEdit={startEdit}
        onDelete={deleteTask}
        onToggle={toggleStatus}
      />

      {/* Add modal */}
      {isAdding && (
        <div className="modal" onClick={handleModalBackdropClick}>
          <TaskForm
            onSave={saveTask}
            onCancel={() => setIsAdding(false)}
            initial={null}
          />
        </div>
      )}

      {/* Edit modal */}
      {editingTask && (
        <div className="modal" onClick={handleModalBackdropClick}>
          <TaskForm
            initial={editingTask}
            onSave={saveTask}
            onCancel={() => setEditingTask(null)}
          />
        </div>
      )}
    </div>
  );
}
