import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onEdit, onDelete, onToggle }) {
  if (!tasks.length) {
    return (
      <div className="card empty-state">
        <div className="empty-state-icon">📋</div>
        <h3>No tasks found</h3>
        <p>Try adjusting your filters or add a new task to get started!</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((t) => (
        <TaskItem
          key={t.id}
          task={t}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}
