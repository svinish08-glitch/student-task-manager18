
import { useState, useEffect } from "react";

import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import "./App.css";

const API_URL = "https://student-task-manager18-production.up.railway.app/api/tasks";
function App() {

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // GET: Load tasks from Spring Boot
  useEffect(() => {

    async function fetchTasks() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to load tasks");
        }

        const data = await response.json();
        setTasks(data);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();

  }, []);

  // POST: Add task to MySQL through Spring Boot
  async function addTask(newTask) {

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newTask)
      });

      if (!response.ok) {
        throw new Error("Failed to save task");
      }

      const savedTask = await response.json();

      setTasks((previousTasks) => [
        ...previousTasks,
        savedTask
      ]);

      setError("");

    } catch (err) {
      setError(err.message);
    }
  }

  // DELETE: Remove task from database
  async function deleteTask(id) {

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== id)
      );

      setError("");

    } catch (err) {
      setError(err.message);
    }
  }

  // PUT: Update task completion status
  async function toggleTask(id) {

    const selectedTask = tasks.find(
      (task) => task.id === id
    );

    if (!selectedTask) return;

    const updatedTask = {
      ...selectedTask,
      completed: !selectedTask.completed
    };

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedTask)
      });

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      const savedTask = await response.json();

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === id ? savedTask : task
        )
      );

      setError("");

    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app">

      <Header />

      <main className="dashboard">

        <h2>Dashboard</h2>

        {error && (
          <p className="error-message">{error}</p>
        )}

        <TaskForm onAddTask={addTask} />

        {loading ? (
          <p>Loading tasks...</p>
        ) : (
          <TaskList
            tasks={tasks}
            onDelete={deleteTask}
            onToggle={toggleTask}
          />
        )}

      </main>

    </div>
  );
}

export default App;