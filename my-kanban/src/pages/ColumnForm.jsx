// src/pages/ColumnForm.jsx
import React from "react";

export default function ColumnForm({ index, column, colors, onChange, onRemove }) {
  const handleTitle = (e) => onChange(index, { ...column, title: e.target.value });
  const handleColor = (e) => onChange(index, { ...column, color: e.target.value });

  return (
    <div className="col-form">
      <label>
        Title:
        <input
          type="text"
          value={column.title}
          onChange={handleTitle}
          placeholder="Column title"
        />
      </label>

      <label>
        Colour:
        <select value={column.color} onChange={handleColor}>
          {colors.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>

      <button type="button" className="remove-btn" onClick={() => onRemove(index)}>
        ✕ Remove
      </button>

      {/* Small visual colour swatch */}
      <span
        className="color-swatch"
        style={{
          background: column.color,
          display: "inline-block",
          width: "16px",
          height: "16px",
          borderRadius: "4px",
          marginLeft: "8px",
          verticalAlign: "middle",
        }}
      />
    </div>
  );
}
