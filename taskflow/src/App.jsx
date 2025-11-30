import React, { useEffect, useState } from "react";
import API from "./api.js";
import TaskItem from "./components/TaskItem";
import TaskForm from "./components/TaskForm";
import Login from "./components/Login";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [user, setUser] = useState(
    localStorage.getItem("token") ? { loggedIn: true } : null
  );

  // Load tasks only when user is logged in
  useEffect(() => {
    if (user) {
      loadTasks();
    }
  }, [user]);

  const loadTasks = async () => {
    try {
      const res = await API.get("/api/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error("Error loading tasks:", err);
    }
  };

  const addTask = async (task) => {
    try {
      await API.post("/api/tasks", task);
      loadTasks();
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };
//  fghds
  const updateTask = async (updated) => {
    try {
      await API.put(`/api/tasks/${taskToEdit.id}`, updated);
      setTaskToEdit(null);
      loadTasks();
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/api/tasks/${id}`);
      loadTasks();
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  const toggleCompletion = async (task) => {
    try {
      await API.put(`/api/tasks/${task.id}`, {
        ...task,
        completed: !task.completed,
      });
      loadTasks();
    } catch (err) {
      console.error("Error toggling completion:", err);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      {!user ? (
        <Login setUser={setUser} />
      ) : (
        <>
          <h1 className="text-3xl font-bold text-center mb-4">To-Do App</h1>

          <TaskForm
            onSubmit={taskToEdit ? updateTask : addTask}
            taskToEdit={taskToEdit}
          />

          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onDelete={deleteTask}
              onToggle={toggleCompletion}
              onEdit={(t) => setTaskToEdit(t)}
            />
          ))}
        </>
      )}
    </div>
  );
}

export default App;


