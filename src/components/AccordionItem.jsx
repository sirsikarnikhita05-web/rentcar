// src/components/AccordionItem.jsx

import React from "react";

export default function AccordionItem({ q, a, open, toggle }) {
  return (
    <div className="accordion-item">
      {/* Header */}
      <button
        className="accordion-header"
        onClick={toggle}
        style={{
          width: "100%",
          textAlign: "left",
          padding: "20px 0",
          background: "none",
          border: "none",
          fontSize: 16,
          fontWeight: 600,
          color: "#1a1a2e",
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "inherit",
        }}
      >
        <span>{q}</span>

        <span
          style={{
            fontSize: 20,
            color: "#2563eb",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
            transition: "transform 0.25s ease",
            display: "inline-block",
          }}
        >
          +
        </span>
      </button>

      {/* Body */}
      {open && (
        <div
          className="accordion-body"
          style={{
            fontSize: 15,
            color: "#6b6b8a",
            lineHeight: 1.8,
            paddingBottom: 20,
          }}
        >
          {a}
        </div>
      )}
    </div>
  );
}