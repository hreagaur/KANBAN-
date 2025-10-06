// src/pages/ColumnManager.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

import { useColumns } from "../context/ColumnsContext";
import ColumnForm from "./ColumnForm";
import Header from "../components/Header";

export default function ColumnManager() {
  const navigate = useNavigate();
  const { columns, replaceAllColumns, presetColors, reorderColumns } = useColumns();

  /* ---------- 1️⃣  Convert context → array for editing ---------- */
  const initialArray = Object.values(columns).map((c) => ({
    title: c.title,
    color: c.color,
  }));
  const [formCols, setFormCols] = useState(initialArray);
  const MAX_COLS = 5;

  /* ---------- 2️⃣  Handlers ---------- */
  const addEmptyColumn = () => {
    if (formCols.length >= MAX_COLS) return;
    setFormCols([...formCols, { title: "", color: presetColors[0] }]);
  };
  const updateColumn = (idx, newCol) => {
    const copy = [...formCols];
    copy[idx] = newCol;
    setFormCols(copy);
  };
  const removeColumn = (idx) => setFormCols(formCols.filter((_, i) => i !== idx));

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const start = result.source.index;
    const end   = result.destination.index;
    const reordered = Array.from(formCols);
    const [removed] = reordered.splice(start, 1);
    reordered.splice(end, 0, removed);
    setFormCols(reordered);
  };

  const saveAndGoBack = () => {
    const cleaned = formCols.filter((c) => c.title.trim() !== "");
    if (cleaned.length === 0) {
      alert("Add at least one column before saving.");
      return;
    }
    replaceAllColumns(cleaned);
    navigate("/board");                // go back to the Kanban board
  };

  /* ---------- 3️⃣  UI ---------- */
  return (
    <>
      {/* ----- SAME HEADER USED EVERYWHERE ----- */}
      {/* No extra “Back to Board” button – the Board link in the header already does that */}
      <Header title="Edit Columns" />

      {/* ----- COLUMN‑MANAGER CONTENT ----- */}
      <div
        className="manager-page"
        style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}
      >
        <h2>Create / Edit Columns</h2>

        <p style={{ marginBottom: "1rem", color: "#555" }}>
          Use the form below to add, rename, colour‑code or delete columns.
          You can have a maximum of <strong>5</strong> columns.
          Drag the preview on the right to reorder them. When you’re happy,
          click <strong>Save</strong> to go back to the board.
        </p>

        <div className="manager-grid" style={{ display: "flex", gap: "30px" }}>
          {/* ---------- Left side – Inline column forms ---------- */}
          <div style={{ flex: 1 }}>
            {formCols.map((col, idx) => (
              <ColumnForm
                key={idx}
                index={idx}
                column={col}
                colors={presetColors}
                onChange={updateColumn}
                onRemove={removeColumn}
              />
            ))}

            <button
              type="button"
              onClick={addEmptyColumn}
              disabled={formCols.length >= MAX_COLS}
              style={{
                marginTop: "12px",
                padding: "8px 12px",
                background: "#1976d2",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: formCols.length >= MAX_COLS ? "not-allowed" : "pointer",
              }}
            >
              + Create Column
            </button>
          </div>

          {/* ---------- Right side – Preview & reorder ---------- */}
          <div style={{ width: "260px" }}>
            <h4>Preview / Order</h4>

            <DragDropContext onDragEnd={onDragEnd}>
              <Droppable droppableId="preview">
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    style={{
                      background: "#fafafa",
                      padding: "8px",
                      minHeight: "120px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                    }}
                  >
                    {formCols.map((col, idx) => (
                      <Draggable
                        key={idx}
                        draggableId={`preview-${idx}`}
                        index={idx}
                      >
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            style={{
                              userSelect: "none",
                              padding: "8px",
                              margin: "0 0 6px 0",
                              background: snapshot.isDragging
                                ? "#e3f2fd"
                                : "#fff",
                              border: "1px solid #ccc",
                              borderRadius: "4px",
                              display: "flex",
                              alignItems: "center",
                              ...provided.draggableProps.style,
                            }}
                          >
                            <span
                              style={{
                                width: "12px",
                                height: "12px",
                                background: col.color,
                                borderRadius: "2px",
                                marginRight: "8px",
                              }}
                            />
                            {col.title || <em>(no title)</em>}
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </DragDropContext>

            <button
              type="button"
              onClick={saveAndGoBack}
              style={{
                marginTop: "12px",
                width: "100%",
                padding: "10px",
                background: "#4caf50",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Save &amp; Go to Board
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
