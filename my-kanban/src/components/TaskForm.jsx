// src/components/TaskForm.jsx
import React, { useState } from "react";
import { useColumns } from "../context/ColumnsContext";

export default function TaskForm({ columnId, onCancel, onSubmit }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const { addTask } = useColumns();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    // If the parent (modal) supplied its own onSubmit, use it.
    // Otherwise fall back to the original behaviour (add from a column).
    if (onSubmit) {
      onSubmit(trimmed, desc);
    } else {
      addTask(columnId, trimmed, desc);
    }

    // Reset local fields and close the form/modal
    setTitle("");
    setDesc("");
    onCancel();
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginTop: "8px",
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        background: "#fafafa",
        padding: "10px",
        borderRadius: "4px",
        border: "1px solid #ddd",
      }}
    >
      {/* ----- Title input ----- */}
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        style={{
          padding: "6px 8px",
          border: "1px solid #ccc",
          borderRadius: "4px",
          fontSize: "0.95rem",
        }}
      />

      {/* ----- Description (optional) ----- */}
      <textarea
        placeholder="Description (optional)"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        rows={2}
        style={{
          padding: "6px 8px",
          border: "1px solid #ccc",
          borderRadius: "4px",
          fontSize: "0.9rem",
          resize: "vertical",
        }}
      />

      {/* ----- Buttons ----- */}
      <div style={{ display: "flex", gap: "6px", marginTop: "4px" }}>
        <button
          type="submit"
          style={{
            background: "#4caf50",
            color: "#fff",
            border: "none",
            padding: "4px 12px",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Add
        </button>

        <button
          type="button"
          onClick={onCancel}
          style={{
            background: "#e0e0e0",
            border: "none",
            padding: "4px 12px",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          ✕
        </button>
      </div>
    </form>
  );
}
