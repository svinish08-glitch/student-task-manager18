import TaskCard from "./TaskCard";

function TaskList({ tasks, onDelete, onToggle }) {
  return (
    <div className="task-list">

      <h2>My Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks available. Add your first task!</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={onDelete}
            onToggle={onToggle}
          />
        ))
      )}

    </div>
  );
}

export default TaskList;