import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);

  const [task, setTask] = useState({
    title: "",
    description: "",
  });

  const [editingId, setEditingId] =
    useState(null);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");

      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async () => {
    try {
      await API.post("/tasks", task);

      setTask({
        title: "",
        description: "",
      });

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const updateTask = async () => {
    try {
      await API.put(
        `/tasks/${editingId}`,
        task
      );

      setEditingId(null);

      setTask({
        title: "",
        description: "",
      });

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);

      fetchTasks();
    } catch (error) {
      alert(
        error.response?.data?.message
      );
    }
  };

  const editTask = (task) => {
    setEditingId(task._id);

    setTask({
      title: task.title,
      description: task.description,
    });
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">
        Task Management Dashboard
      </h1>

      <div className="task-form">
        <h2>
          {editingId
            ? "Update Task"
            : "Create New Task"}
        </h2>

        <input
          placeholder="Task Title"
          value={task.title}
          onChange={(e) =>
            setTask({
              ...task,
              title: e.target.value,
            })
          }
        />

        <input
          placeholder="Task Description"
          value={task.description}
          onChange={(e) =>
            setTask({
              ...task,
              description:
                e.target.value,
            })
          }
        />

        {editingId ? (
          <button
            onClick={updateTask}
          >
            Update Task
          </button>
        ) : (
          <button
            onClick={createTask}
          >
            Create Task
          </button>
        )}

        <button
          style={{
            marginLeft: "10px",
          }}
          onClick={logout}
        >
          Logout
        </button>
      </div>

      <div className="task-grid">
        {tasks.map((t) => (
          <div
            className="task-card"
            key={t._id}
          >
            <h3>{t.title}</h3>

            <p>{t.description}</p>

            <p>
              <strong>
                Status:
              </strong>{" "}
              {t.status}
            </p>

            <button
              className="edit-btn"
              onClick={() =>
                editTask(t)
              }
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() =>
                deleteTask(
                  t._id
                )
              }
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;