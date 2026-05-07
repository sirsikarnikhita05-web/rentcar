// src/components/FilterGroup.jsx

import React from "react";

export default function FilterGroup({ label, options, value, onChange }) {
  return (
    <div style={{ marginBottom: 24 }}>
      {/* Label */}
      <div
        style={{
          fontSize: 12,
          fontWeight: 700,
          color: "#9ca3af",
          textTransform: "uppercase",
          letterSpacing: "0.07em",
          marginBottom: 12,
        }}
      >
        {label}
      </div>

      {/* Options */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {options.map((option) => (
          <span
            key={option}
            onClick={() => onChange(option)}
            className={`chip ${value === option ? "active" : ""}`}
            style={{
              fontSize: 12,
              cursor: "pointer",
            }}
          >
            {option}
          </span>
        ))}
      </div>
    </div>
  );
}