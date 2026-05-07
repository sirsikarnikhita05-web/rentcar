// src/components/CarCard.jsx

import React from "react";

export default function CarCard({ car, onSelect }) {
  return (
    <div
      className="card"
      onClick={() => onSelect?.(car)}
      style={{ cursor: "pointer" }}
    >
      {/* Image */}
      <div style={{ position: "relative", height: 180, overflow: "hidden" }}>
        <img
          src={car.image}
          alt={car.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.4s",
          }}
          onMouseEnter={(e) =>
            (e.target.style.transform = "scale(1.05)")
          }
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        />

        {/* Tags */}
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            display: "flex",
            gap: 6,
          }}
        >
          {car.tags?.slice(0, 2).map((t) => (
            <span
              key={t}
              className="tag"
              style={{
                background: "rgba(15,23,42,0.7)",
                color: "white",
                fontSize: 10,
                backdropFilter: "blur(4px)",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Rating */}
        <div
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            background: "rgba(255,255,255,0.95)",
            borderRadius: 8,
            padding: "4px 10px",
            fontSize: 12,
            fontWeight: 700,
            color: "#f59e0b",
          }}
        >
          ★ {car.rating}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "18px 20px 20px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 14,
          }}
        >
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 3 }}>
              {car.name}
            </h3>
            <span style={{ fontSize: 12, color: "#9ca3af" }}>
              {car.type}
            </span>
          </div>

          <div style={{ textAlign: "right" }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: "#2563eb" }}>
              ₹{car.price}
            </span>
            <span
              style={{ fontSize: 12, color: "#9ca3af", display: "block" }}
            >
              /day
            </span>
          </div>
        </div>

        {/* Specs */}
        <div
          style={{
            display: "flex",
            gap: 10,
            fontSize: 12,
            color: "#6b6b8a",
          }}
        >
          <span>👥 {car.seats}</span>
          <span>·</span>
          <span>⛽ {car.fuel}</span>
          <span>·</span>
          <span>❄️ AC</span>
        </div>

        <button
          className="btn-primary"
          style={{
            width: "100%",
            marginTop: 16,
            padding: "10px",
            fontSize: 13,
          }}
        >
          View Details
        </button>
      </div>
    </div>
  );
}