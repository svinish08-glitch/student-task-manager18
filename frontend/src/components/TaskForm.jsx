function TaskForm({ onAddTask }) {

  function handleSubmit(event) {
    event.preventDefault();

    const newTask = {
      title: event.target.title.value,
      description: event.target.description.value,
      priority: event.target.priority.value,
      dueDate: event.target.dueDate.value,
      completed: false
    };

    onAddTask(newTask);

    event.target.reset();
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>

      <h2>Add New Task</h2>

      <input
        name="title"
        type="text"
        placeholder="Enter task title"
        required
      />

      <textarea
        name="description"
        placeholder="Enter task description"
        required
      />

      <select name="priority" defaultValue="Medium">
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <input name="dueDate" type="date" required />

      <button type="submit">Add Task</button>

    </form>
  );
}

export default TaskForm;