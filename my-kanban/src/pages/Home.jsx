/* src/pages/Home.jsx */
import React from "react";
import Header from "../components/Header";

export default function Home() {
  return (
    <>
      {/* ---- common header (used on every page) ---- */}
      <Header title="My Kanban Planner" />

      {/* ---- main content for the home page ---- */}
      <main
        style={{
          maxWidth: "800px",
          margin: "40px auto",
          padding: "0 20px",
          textAlign: "center",
        }}
      >
        {/* big heading */}
        <h2 style={{ fontSize: "2.2rem", marginBottom: "1rem" }}>
          From a Fixed Board to Your Personal Planner
        </h2>

        {/* short intro paragraph */}
        <p style={{ fontSize: "1.1rem", lineHeight: "1.6", color: "#555" }}>
          We’ve turned a classic Kanban board into a friendly,
          <br />
          user‑focused planner that puts you in control.
          <br />
          Create columns, add tasks, drag‑and‑drop – all
          <br />
          in a clean, intuitive UI.
        </p>

        {/* call‑to‑action buttons – just showcase they work */}
        <div style={{ marginTop: "30px", display: "flex", gap: "16px", justifyContent: "center" }}>
          <a
            href="/board"
            style={{
              background: "#4caf50",
              color: "#fff",
              padding: "12px 24px",
              borderRadius: "4px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Open My Kanban Board
          </a>

          <a
            href="/columns"
            style={{
              background: "#ff9800",
              color: "#fff",
              padding: "12px 24px",
              borderRadius: "4px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Manage Columns
          </a>
        </div>
      </main>
    </>
  );
}
