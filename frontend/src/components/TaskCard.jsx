function TaskCard({ task, onDelete, onToggle }) {
  return (
    <div className="task-card">

      <div className="task-card-header">
        <h3>{task.title}</h3>

        <span className={`priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>

      <p>{task.description}</p>

      <p>
        <strong>Due Date:</strong> {task.dueDate || "Not selected"}
      </p>

      <div className="task-actions">

        <button
          onClick={() => onToggle(task.id)}
          className="complete-btn"
        >
          {task.completed ? "Mark Pending" : "Complete"}
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="delete-btn"
        >
          Delete
        </button>

      </div>

      <p className={task.completed ? "completed" : "pending"}>
        {task.completed ? "Completed" : "Pending"}
      </p>

    </div>
  );
}

export default TaskCard;