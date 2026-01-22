import React from "react";
import "../styles/TaskItem.css";

export default function TaskItem({ task, onEdit, onDelete, onToggle }) {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
          className="task-checkbox"
        />
        <div className="task-text">
          <h4>{task.title}</h4>
          {task.description && <p>{task.description}</p>}
          <small>{new Date(task.createdAt).toLocaleDateString()}</small>
        </div>
      </div>
      <div className="task-actions">
        <button onClick={onEdit} className="edit-btn">
          Edit
        </button>
        <button onClick={onDelete} className="delete-btn">
          Delete
        </button>
      </div>
    </div>
  );
}
