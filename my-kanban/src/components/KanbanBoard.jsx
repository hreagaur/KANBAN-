// src/components/KanbanBoard.jsx
import React, { useState } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import { useNavigate } from "react-router-dom";

import { useColumns } from "../context/ColumnsContext";
import Column from "./Column";
import Header from "./Header";
import TaskForm from "./TaskForm";

/* --------------------------------------------------------------- */
export default function KanbanBoard() {
  const {
    columns,
    setColumns,
    reorderColumns,
    addTask,
  } = useColumns();

  const navigate = useNavigate();

  /* ---------- DRAG‑AND‑DROP FOR TASKS ---------- */
  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    const startCol = columns[source.droppableId];
    const endCol   = columns[destination.droppableId];

    // same column → reorder tasks
    if (startCol.id === endCol.id) {
      const newTasks = Array.from(startCol.tasks);
      const [moved] = newTasks.splice(source.index, 1);
      newTasks.splice(destination.index, 0, moved);
      const updated = { ...startCol, tasks: newTasks };
      setColumns({ ...columns, [updated.id]: updated });
      return;
    }

    // different columns → move & inherit colour
    const startTasks = Array.from(startCol.tasks);
    const [movedTask] = startTasks.splice(source.index, 1);
    movedTask.color = endCol.color;          // <-- colour follows the destination column
    const endTasks = Array.from(endCol.tasks);
    endTasks.splice(destination.index, 0, movedTask);

    setColumns({
      ...columns,
      [startCol.id]: { ...startCol, tasks: startTasks },
      [endCol.id]:   { ...endCol,   tasks: endTasks },
    });
  };

  /* ---------- GLOBAL “Add Task” MODAL ---------- */
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [selectedColId, setSelectedColId] = useState(
    Object.keys(columns)[0] || ""
  );

  const openTaskModal = () => setShowTaskModal(true);
  const closeTaskModal = () => setShowTaskModal(false);

  const handleAddTask = (colId, title, description) => {
    addTask(colId, title, description);
    closeTaskModal();
  };

  /* --------------------------------------------------------------- */
  return (
    <>
      {/* ------------------- COMMON HEADER ------------------- */}
      <Header title="My Kanban Board" />

      {/* ------------- TOOLBAR – right‑aligned buttons -------- */}
      <div className="board-toolbar">
        <button
          type="button"
          onClick={() => navigate("/columns")}
          className="toolbar-btn edit-btn"
        >
          Edit Table
        </button>

        <button
          type="button"
          onClick={openTaskModal}
          className="toolbar-btn add-btn"
        >
          + Task
        </button>
      </div>

      {/* ------------------- BOARD CONTENT -------------------- */}
      <div className="board-container">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="kanban">
            {Object.values(columns).map((col) => (
              <Column key={col.id} column={col} tasks={col.tasks} />
            ))}
          </div>
        </DragDropContext>
      </div>

      {/* ------------------- GLOBAL MODAL -------------------- */}
      {showTaskModal && (
        <div
          onClick={closeTaskModal}
          className="modal-overlay"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              borderRadius: "8px",
              padding: "20px",
              minWidth: "320px",
              maxWidth: "90%",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            }}
          >
            <h2 style={{ marginTop: 0, marginBottom: "12px" }}>
              Add a new task
            </h2>

            {/* ---- pick the column ---- */}
            <label style={{ display: "block", marginBottom: "8px" }}>
              Column:
              <select
                value={selectedColId}
                onChange={(e) => setSelectedColId(e.target.value)}
                style={{
                  width: "100%",
                  marginTop: "4px",
                  padding: "6px",
                  borderRadius: "4px",
                }}
              >
                {Object.values(columns).map((col) => (
                  <option key={col.id} value={col.id}>
                    {col.title}
                  </option>
                ))}
              </select>
            </label>

            {/* ---- reuse the same TaskForm component ---- */}
            <TaskForm
              columnId={selectedColId}
              onCancel={closeTaskModal}
              onSubmit={(title, desc) =>
                handleAddTask(selectedColId, title, desc)
              }
            />
          </div>
        </div>
      )}
    </>
  );
}
