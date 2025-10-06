// src/context/ColumnsContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";

/* ---------- 5 preset colours (you can change them) ---------- */
export const PRESET_COLORS = [
  "#ffeb3b", // Yellow
  "#ff9800", // Orange
  "#4caf50", // Green
  "#2196f3", // Blue
  "#9c27b0", // Purple
];

/* ---------- default columns – tasks now contain a colour field ---------- */
const DEFAULT_COLUMNS = {
  todo: {
    id: "todo",
    title: "To Do",
    color: PRESET_COLORS[0],
    tasks: [
      {
        id: "task-1",
        title: "Task 1",
        description: "",
        color: PRESET_COLORS[0],
        createdAt: Date.now(),   // you can keep the old timestamp if you wish
      },
      {
        id: "task-2",
        title: "Task 2",
        description: "",
        color: PRESET_COLORS[0],
        createdAt: Date.now(),
      },
      {
        id: "task-3",
        title: "Task 3",
        description: "",
        color: PRESET_COLORS[0],
        createdAt: Date.now(),
      },
    ],
  },
  now: {
    id: "now",
    title: "Now",
    color: PRESET_COLORS[1],
    tasks: [
      {
        id: "eat-and-sleep",
        title: "eat and sleep",
        description: "",
        color: PRESET_COLORS[1],
        createdAt: Date.now(),
      },
    ],
  },
  later: {
    id: "later",
    title: "Later",
    color: PRESET_COLORS[2],
    tasks: [
      {
        id: "dance-and-die",
        title: "dance and die",
        description: "",
        color: PRESET_COLORS[2],
        createdAt: Date.now(),
      },
    ],
  },
  urgent: {
    id: "urgent",
    title: "Urgent",
    color: PRESET_COLORS[3],
    tasks: [
      {
        id: "what",
        title: "asi",
        description: "",
        color: PRESET_COLORS[3],
        createdAt: Date.now(),
      },
    ],
  },
  done: {
    id: "done",
    title: "Done",
    color: PRESET_COLORS[4],
    tasks: [
      {
        id: "asdf",
        title: "asdfg",
        description: "",
        color: PRESET_COLORS[4],
        createdAt: Date.now(),
      },
    ],
  },
};

const ColumnsContext = createContext();
export const useColumns = () => useContext(ColumnsContext);

export const ColumnsProvider = ({ children }) => {
  // -----------------------------------------------------------------
  // Initialise from localStorage (fallback to defaults)
  const [columns, setColumns] = useState(() => {
    const stored = localStorage.getItem("kanbanColumns");
    return stored ? JSON.parse(stored) : DEFAULT_COLUMNS;
  });

  // Persist to localStorage whenever `columns` changes
  useEffect(() => {
    localStorage.setItem("kanbanColumns", JSON.stringify(columns));
  }, [columns]);

  // -----------------------------------------------------------------
  // Re‑order columns (used by the column‑manager preview)
  const reorderColumns = (startIndex, endIndex) => {
    const colIds = Object.keys(columns);
    const [removed] = colIds.splice(startIndex, 1);
    colIds.splice(endIndex, 0, removed);
    const newColumns = {};
    colIds.forEach((id) => {
      newColumns[id] = columns[id];
    });
    setColumns(newColumns);
  };

  // Replace all columns (used when the manager saves)
  const replaceAllColumns = (newCols) => {
    const formatted = {};
    newCols.forEach((col, idx) => {
      const id = `col-${idx}-${Date.now()}`;
      formatted[id] = { id, title: col.title, color: col.color, tasks: [] };
    });
    setColumns(formatted);
  };

  // -----------------------------------------------------------------
  // **Task helpers**
  // When a task is *created* it inherits the colour of the column
  // and now also gets a `createdAt` timestamp.
  const addTask = (columnId, title, description = "") => {
    setColumns((prev) => {
      const column = prev[columnId];
      if (!column) return prev;

      const newTask = {
        id: `task-${Date.now()}`,
        title,
        description,
        color: column.color,    // <-- inherit column colour
        createdAt: Date.now(),  // <-- NEW timestamp
      };

      const updatedColumn = {
        ...column,
        tasks: [...column.tasks, newTask],
      };
      return { ...prev, [columnId]: updatedColumn };
    });
  };

  const deleteTask = (columnId, taskId) => {
    setColumns((prev) => {
      const column = prev[columnId];
      if (!column) return prev;
      const filtered = column.tasks.filter((t) => t.id !== taskId);
      const updatedColumn = { ...column, tasks: filtered };
      return { ...prev, [columnId]: updatedColumn };
    });
  };

  // -----------------------------------------------------------------
  const value = {
    columns,
    setColumns,
    reorderColumns,
    replaceAllColumns,
    addTask,
    deleteTask,
    presetColors: PRESET_COLORS,
  };

  return (
    <ColumnsContext.Provider value={value}>
      {children}
    </ColumnsContext.Provider>
  );
};
