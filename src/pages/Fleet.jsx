import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Fleet() {
  const navigate = useNavigate();

  const cars = [
    {
      id: 1,
      name: "BMW 5 Series",
      type: "Sedan",
      price: 120000,
      image:
        "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 2,
      name: "Audi Q7",
      type: "SUV",
      price: 150000,
      image:
        "https://images.unsplash.com/photo-1605559424843-9e4c6b6b1c44?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 3,
      name: "Mercedes C-Class",
      type: "Sedan",
      price: 110000,
      image:
        "https://images.unsplash.com/photo-1616788494707-ec28f08d05a5?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 4,
      name: "Range Rover Evoque",
      type: "SUV",
      price: 118000,
      image:
        "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 5,
      name: "Porsche 911",
      type: "Sports",
      price: 250000,
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
    },
  ];

  const [filter, setFilter] = useState("All");

  const filteredCars =
    filter === "All" ? cars : cars.filter((car) => car.type === filter);

  const types = ["All", "Sedan", "SUV", "Sports"];

  return (
    <div style={{ padding: "40px 20px", maxWidth: 1200, margin: "0 auto" }}>
      {/* HEADER */}
      <h1 style={{ textAlign: "center", fontSize: 36, marginBottom: 10 }}>
        Our Premium Fleet
      </h1>

      <p style={{ textAlign: "center", color: "#666", marginBottom: 30 }}>
        Choose from luxury sedans, SUVs, and sports cars
      </p>

      {/* FILTERS */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 10,
          marginBottom: 40,
          flexWrap: "wrap",
        }}
      >
        {types.map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            style={{
              padding: "8px 16px",
              borderRadius: 20,
              border: "1px solid #ddd",
              background: filter === type ? "#2563eb" : "white",
              color: filter === type ? "white" : "#333",
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            {type}
          </button>
        ))}
      </div>

      {/* CAR GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 25,
        }}
      >
        {filteredCars.map((car) => (
          <div
            key={car.id}
            style={{
              borderRadius: 16,
              overflow: "hidden",
              background: "white",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
              transition: "transform 0.2s",
            }}
          >
            {/* IMAGE */}
            <img
              src={car.image}
              alt={car.name}
              style={{
                width: "100%",
                height: 180,
                objectFit: "cover",
              }}
            />

            {/* CONTENT */}
            <div style={{ padding: 15 }}>
              <h3 style={{ margin: "0 0 5px" }}>{car.name}</h3>
              <p style={{ margin: "0 0 10px", color: "#666" }}>
                {car.type}
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontWeight: 600 }}>
                  ₹{car.price}/day
                </span>

                <button
                  onClick={() => navigate("/contact")}
                  style={{
                    background: "#2563eb",
                    color: "white",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: 8,
                    cursor: "pointer",
                    fontSize: 13,
                  }}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* EMPTY STATE */}
      {filteredCars.length === 0 && (
        <p style={{ textAlign: "center", marginTop: 40 }}>
          No cars available in this category.
        </p>
      )}
    </div>
  );
}

