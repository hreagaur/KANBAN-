// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import KanbanBoard from "./components/KanbanBoard";
import ColumnManager from "./pages/ColumnManager";

/* ----- NEW: import provider ------------------------------------- */
import { ColumnsProvider } from "./context/ColumnsContext";

function App() {
  return (
    /* ----- NEW: provider wraps the router ---------------------- */
    <ColumnsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/board" element={<KanbanBoard />} />
          <Route path="/columns" element={<ColumnManager />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ColumnsProvider>
  );
}

export default App;
