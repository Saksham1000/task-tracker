import { useState } from 'react';
import ConfirmModal from './ConfirmModal';

export default function TaskItem({ task, onEdit, onDelete, onToggle }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    // Reset time for comparison
    today.setHours(0, 0, 0, 0);
    tomorrow.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);
    
    if (date.getTime() === today.getTime()) {
      return "Today";
    } else if (date.getTime() === tomorrow.getTime()) {
      return "Tomorrow";
    } else if (date < today) {
      const daysDiff = Math.floor((today - date) / (1000 * 60 * 60 * 24));
      return `${daysDiff} day${daysDiff > 1 ? 's' : ''} ago`;
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
      });
    }
  };

  const isOverdue = () => {
    const date = new Date(task.dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);
    return date < today && task.status !== "Done";
  };

  const [showConfirm, setShowConfirm] = useState(false);
  const handleDeleteConfirm = () => {
    onDelete(task.id);
    setShowConfirm(false);
  };
  const handleCancel = () => setShowConfirm(false);

  return (
    <li className={`task-item ${task.status === "Done" ? "done" : ""}`}>
      <div className="task-main">
        <div style={{ flex: 1 }}>
          <div className="task-title">{task.title}</div>
          <div className="task-meta">
            <span className="task-date">
              <span>📅</span>
              <span style={{ 
                color: isOverdue() ? 'var(--danger)' : 'inherit',
                fontWeight: isOverdue() ? 600 : 'normal'
              }}>
                Due: {formatDate(task.dueDate)}
              </span>
            </span>
            <span className={`status-badge ${task.status.toLowerCase()}`}>
              {task.status}
            </span>
          </div>
        </div>
      </div>

      <div className="actions">
        <button 
          className="action toggle" 
          onClick={() => onToggle(task.id)}
          title={task.status === "Done" ? "Mark as Pending" : "Mark as Done"}
        >
          {task.status === "Done" ? "↩ Pending" : "✓ Done"}
        </button>
        <button 
          className="action edit" 
          onClick={() => onEdit(task)}
          title="Edit task"
        >
          ✏ Edit
        </button>
        <button 
          className="action delete" 
          onClick={() => setShowConfirm(true)}
          title="Delete task"
        >
          🗑 Delete
        </button>
      </div>

      <ConfirmModal
        open={showConfirm}
        title="Delete Task"
        message={`Are you sure you want to delete "${task.title}"?`}
        onConfirm={handleDeleteConfirm}
        onCancel={handleCancel}
        confirmText="Delete"
        cancelText="Cancel"
      />
    </li>
  );
}
