// src/components/Header.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";

/**
 * Props
 * -----
 * title    – page title displayed on the left side of the bar.
 * children – optional extra nodes (e.g. a “Back to Board” button).  
 *            Not needed for Home/About pages, but used on the column‑manager.
 */
export default function Header({ title, children }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header
      style={{
        background: "#1976d2",
        color: "#fff",
        padding: "12px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 10,
        boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
      }}
    >
      {/* ---- page title ---- */}
      <h1 style={{ margin: 0, fontSize: "1.4rem" }}>{title}</h1>

      {/* ---- navigation links – appear on every route ---- */}
      <nav style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        <Link
          to="/"
          style={{
            color: "#fff",
            textDecoration: "none",
            fontWeight: isActive("/") ? "bold" : "normal",
          }}
        >
          Home
        </Link>

        <Link
          to="/board"
          style={{
            color: "#fff",
            textDecoration: "none",
            fontWeight: isActive("/board") ? "bold" : "normal",
          }}
        >
          Board
        </Link>

        <Link
          to="/about"
          style={{
            color: "#fff",
            textDecoration: "none",
            fontWeight: isActive("/about") ? "bold" : "normal",
          }}
        >
          About Me
        </Link>

        {/* optional extra children – we use it on the column‑manager for a quick “Back to Board” */}
        {children}
      </nav>
    </header>
  );
}
