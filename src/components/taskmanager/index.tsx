"use client";

import { useEffect, useReducer, useState } from "react";
import style from "./styles.module.scss";
import Modal from "../modal";
import Input from "../input";
import type { Action, ITask, TaskState,  } from "./type";

const initialState: TaskState = { tasks: [] };

function reducer(state: typeof initialState, action: Action): TaskState {
  switch (action.type) {
    case "addTask":
      return { ...state, tasks: [...state.tasks, action.payload] };

    case "deleteTask":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.id),
      };

    case "editTask":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.id
            ? { ...task, title: action.title, description: action.description }
            : task
        ),
      };

    case "toggleTask":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.id ? { ...task, completed: !task.completed } : task
        ),
      };

    default:
      return state;
  }
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

const TaskManager = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [selectedTask, setSelectedTask] = useState<ITask | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editId, setEditId] = useState<string | null>(null);

  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      const parsedTasks = JSON.parse(storedTasks).map((t: ITask) => ({
        ...t,
        createdAt: new Date(t.createdAt),
      }));
      parsedTasks.forEach((task: ITask) =>
        dispatch({ type: "addTask", payload: task })
      );
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(state.tasks));
  }, [state.tasks]);

  useEffect(() => {
    const fetchLocation = () => {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const locationData = {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              timestamp: new Date().toISOString(),
            };
            localStorage.setItem("userLocation", JSON.stringify(locationData));
            console.log("Current Location:", locationData);
          },
          (error) => {
            console.error("Error getting location:", error);
          }
        );
      }
    };

    fetchLocation();
    const interval = setInterval(fetchLocation, 10 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  const handleAddTask = () => {
    if (title.trim() === "") return;

    dispatch({
      type: "addTask",
      payload: {
        id: generateId(),
        title,
        description,
        completed: false,
        createdAt: new Date(),
      },
    });

    setTitle("");
    setDescription("");
    setIsModalOpen(false);
  };

  const handleViewTask = (task: ITask) => {
    setSelectedTask(task);
    setIsViewModalOpen(true);
  };

  const handleEditOpen = (task: ITask) => {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditId(task.id);
    setIsEditModalOpen(true);
  };

  const handleEditSubmit = () => {
    if (!editId) return;

    dispatch({
      type: "editTask",
      id: editId,
      title: editTitle,
      description: editDescription,
    });

    setIsEditModalOpen(false);
  };

  const completedTasks = state.tasks.filter((t) => t.completed);
  const incompletedTasks = state.tasks.filter((t) => !t.completed);

  return (
    <div className={style.mainWrapper}>
      <div className={style.addTaskBtn}>
        <button onClick={() => setIsModalOpen(true)}>Add Task</button>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Task"
      >
        <div>
          <Input
            label="Task Name:"
            placeholder="Enter Task Name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Input
            label="Description:"
            placeholder="Enter Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ height: "100px" }}
          />
          <button onClick={handleAddTask}>Add</button>
          <button onClick={() => setIsModalOpen(false)}>Cancel</button>
        </div>
      </Modal>

      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Task Details"
      >
        <div>
          <Input
            label="Task Name:"
            value={selectedTask?.title || ""}
            readOnly
          />
          <Input
            label="Description:"
            value={selectedTask?.description || ""}
            readOnly
            style={{ height: "100px" }}
          />
        </div>
      </Modal>

      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Task"
      >
        <div>
          <Input
            label="Task Name:"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <Input
            label="Description:"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            style={{ height: "100px" }}
          />
          <button onClick={handleEditSubmit}>Update</button>
          <button onClick={() => setIsEditModalOpen(false)}>Cancel</button>
        </div>
      </Modal>

      <div className={style.taskManager}>
        <div className={style.inCompletedTask}>
          <div className={style.inCompletedTaskText}>Incompleted Tasks</div>
          {incompletedTasks.map((task) => (
            <div key={task.id} className={style.taskRow}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => dispatch({ type: "toggleTask", id: task.id })}
                className={style.checkbox}
              />
              <span
                className={style.taskTitle}
                onClick={() => handleViewTask(task)}
              >
                {task.title}
              </span>
              <div className={style.actions}>
                <button
                  className={style.deleteBtn}
                  onClick={() => dispatch({ type: "deleteTask", id: task.id })}
                >
                  Delete
                </button>
                <button
                  className={style.editBtn}
                  onClick={() => handleEditOpen(task)}
                >
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className={style.divider}></div>

        <div className={style.completedTask}>
          <div className={style.completedTaskText}>Completed Tasks</div>
          {completedTasks.map((task) => (
            <div key={task.id} className={style.taskRow}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => dispatch({ type: "toggleTask", id: task.id })}
                className={style.checkbox}
              />
              <span
                className={style.taskTitle}
                onClick={() => handleViewTask(task)}
              >
                {task.title}
              </span>
              <div className={style.actions}>
                <button
                  className={style.deleteBtn}
                  onClick={() => dispatch({ type: "deleteTask", id: task.id })}
                >
                  Delete
                </button>
                <button
                  className={style.editBtn}
                  onClick={() => handleEditOpen(task)}
                >
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskManager;
