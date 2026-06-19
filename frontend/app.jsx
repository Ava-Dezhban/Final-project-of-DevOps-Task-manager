import { useEffect, useState } from "react";

function App() {
  const [view, setView] = useState("home");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    if (view === "list") {
      fetch("/api/tasks/")
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.error("Error fetching tasks:", err));
    }
  }, [view]);

  const handleCreateTask = async (e) => {
    const formData = new FormData(e.target);
    const taskData = {
      title: formData.get("title"),
      status: formData.get("status")
    };

    try {
      const response = await fetch("/api/tasks/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
      });

      if (response.ok) {
        setView("list");
      } else {
        console.error("Failed to create task. Server responded with an error status.");
      }
    } catch (error) {
      console.error("Network error while trying to create a new task:", error);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
    <h1>Task Manager</h1>

    {view === "home" && (
      <div style={{ display: "flex", gap: "10px" }}>
      <button onClick={() => setView("create")}>Create Task</button>
      <button onClick={() => setView("list")}>Task List</button>
      </div>
    )}

    {view === "list" && (
      <div>
      <button onClick={() => setView("home")} style={{ marginBottom: "15px" }}>
      ← Back to Home
      </button>
      <h2>Task List</h2>

      {tasks.length === 0 ? (
        <p>No tasks available.</p>
      ) : (
        tasks.map(task => (
          <div
          key={task.id}
          style={{ padding: "10px", border: "1px solid #ccc", marginBottom: "5px" }}
          >
          <strong>{task.title}</strong> - {task.status}
          </div>
        ))
      )}
      </div>
    )}

    {view === "create" && (
      <div>
      <button onClick={() => setView("home")} style={{ marginBottom: "15px" }}>
      ← Back to Home
      </button>
      <h2>Create New Task</h2>

      <form onSubmit={handleCreateTask} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "300px" }}>
      <input
      type="text"
      placeholder="Task Title"
      required
      style={{ padding: "8px" }}
      name="title"
      />
      <select name="status" style={{ padding: "8px" }}>
      <option value="todo">Todo</option>
      <option value="pending">Pending</option>
      <option value="in-progress">In Progress</option>
      <option value="completed">Completed</option>
      </select>
      <button type="submit" style={{ padding: "8px" }}>Submit Task</button>
      </form>
      </div>
    )}
    </div>
  );
}

export default App;
