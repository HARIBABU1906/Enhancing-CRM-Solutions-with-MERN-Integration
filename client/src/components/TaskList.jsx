import React, { useState } from "react";
import TaskItem from "./TaskItem";
import "../styles/TaskList.css";

export default function TaskList({ tasks, onUpdateTask, onDeleteTask }) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const handleEdit = (task) => {
    setEditingId(task._id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  const handleSaveEdit = async (id) => {
    await onUpdateTask(id, {
      title: editTitle,
      description: editDescription
    });
    setEditingId(null);
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="task-list">
      <div className="task-stats">
        <h3>Your Tasks</h3>
        <p>
          {completedCount} of {tasks.length} completed
        </p>
      </div>

      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks yet. Create one to get started!</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task._id}>
              {editingId === task._id ? (
                <div className="edit-form">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                  />
                  <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    rows="2"
                  ></textarea>
                  <div className="edit-actions">
                    <button
                      onClick={() => handleSaveEdit(task._id)}
                      className="save-btn"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="cancel-btn"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <TaskItem
                  task={task}
                  onEdit={() => handleEdit(task)}
                  onDelete={() => onDeleteTask(task._id)}
                  onToggle={() =>
                    onUpdateTask(task._id, { completed: !task.completed })
                  }
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
