import { useState } from "react";

export default function TaskForm({ onSave, onCancel, initial = null }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [dueDate, setDueDate] = useState(initial?.dueDate || "");
  const [status, setStatus] = useState(initial?.status || "Pending");
  const [errors, setErrors] = useState({});

  function validate() {
    const newErrors = {};
    
    if (!title.trim()) newErrors.title = "Title is required";
    if (!dueDate) newErrors.dueDate = "Due date is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const task = {
      id: initial?.id || Date.now(),
      title: title.trim(),
      dueDate,
      status
    };

    onSave(task);
  }

  const isEditMode = initial !== null;

  return (
    <div className="card">
      <div className="modal-header">
        <h2>{isEditMode ? "Edit Task" : "Add New Task"}</h2>
        <button type="button" className="modal-close" onClick={onCancel}>×</button>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Title */}
        <div className="form-group">
          <label htmlFor="task-title">Task Title *</label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors({ ...errors, title: "" });
            }}
            placeholder="Enter task title..."
            className={errors.title ? "error" : ""}
            autoFocus
          />
          {errors.title && <span style={{ color: "var(--danger)" }}>{errors.title}</span>}
        </div>

        {/* Date & Status */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="task-date">Due Date *</label>
            <input
              id="task-date"
              type="date"
              value={dueDate}
              onChange={(e) => {
                setDueDate(e.target.value);
                if (errors.dueDate) setErrors({ ...errors, dueDate: "" });
              }}
              className={errors.dueDate ? "error" : ""}
            />
            {errors.dueDate && <span style={{ color: "var(--danger)" }}>{errors.dueDate}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="task-status">Status</label>
            <select id="task-status" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="Pending">Pending</option>
              <option value="Done">Done</option>
            </select>
          </div>
        </div>

        {/* Buttons */}
        <div className="form-actions">
          <button type="button" className="cancel-btn" onClick={onCancel}>Cancel</button>
          <button type="submit">{isEditMode ? "Update Task" : "Add Task"}</button>
        </div>
      </form>
    </div>
  );
}
