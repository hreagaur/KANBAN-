// src/main.jsx   (or src/main.js – whatever your file name is)
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";                   

/* ----- NEW: import the provider --------------------------------- */
import { ColumnsProvider } from "./context/ColumnsContext";

/* -------------------------------------------------------------- */
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* ----- NEW: wrap the whole app with the provider ---------- */}
    <ColumnsProvider>
      <App />
    </ColumnsProvider>
  </React.StrictMode>
);
