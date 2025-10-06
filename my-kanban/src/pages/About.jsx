/* src/pages/About.jsx */
import React from "react";
import Header from "../components/Header";

export default function About() {
  return (
    <>
      <Header title="About Me" />

      <main
        style={{
          maxWidth: "800px",
          margin: "40px auto",
          padding: "0 20px",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
          About This Project
        </h2>

        <p style={{ fontSize: "1.1rem", lineHeight: "1.6", color: "#555" }}>
          {/* Replace this with real content later */}
          i eat all the time and sleep a lot.
          i like to roam and at times dance
        </p>
      </main>
    </>
  );
}
