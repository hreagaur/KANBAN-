// src/components/TaskCard.jsx
import React from "react";
import { Draggable } from "@hello-pangea/dnd";
import { useColumns } from "../context/ColumnsContext";

export default function TaskCard({ task, index, columnId }) {
  const { deleteTask } = useColumns();

  const handleDelete = (e) => {
    e.stopPropagation();               // prevents drag start
    deleteTask(columnId, task.id);
  };

  // format the timestamp (you can tweak the locale)
  const created = new Date(task.createdAt).toLocaleString();

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          className="task-card"
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          style={{
            userSelect: "none",
            background: task.color,      // keep the column colour
            ...provided.draggableProps.style,
          }}
        >
          {/* ---- HEADER: title + delete button ---- */}
          <div className="task-card-header">
            <strong className="task-card-title">{task.title}</strong>
            <button
              onClick={handleDelete}
              className="task-card-delete"
              title="Delete task"
            >
              ✕
            </button>
          </div>

          {/* ---- DESCRIPTION (optional) ---- */}
          {task.description && (
            <p className="task-card-desc">{task.description}</p>
          )}

          {/* ---- FOOTER: timestamp (always bottom‑right) ---- */}
          <div className="task-card-footer">
            <span className="task-card-time">{created}</span>
          </div>
        </div>
      )}
    </Draggable>
  );
}
