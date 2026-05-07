import { useLocation, useNavigate } from "react-router-dom";

export default function CarDetail() {
  const navigate = useNavigate();
  const location = useLocation();

  // car data passed from previous page
  const car = location.state?.car;

  if (!car) {
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        <h2>No Car Data Found</h2>
        <p>Please go back and select a car.</p>

        <button
          onClick={() => navigate("/fleet")}
          style={{
            marginTop: 20,
            padding: "10px 16px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          Back to Fleet
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: 20 }}>
      {/* BACK BUTTON */}
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: 20,
          padding: "8px 12px",
          borderRadius: 8,
          border: "1px solid #ddd",
          cursor: "pointer",
          background: "white",
        }}
      >
        ← Back
      </button>

      {/* CAR DETAIL CARD */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 30,
          background: "white",
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        {/* IMAGE */}
        <img
          src={car.image}
          alt={car.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            minHeight: 300,
          }}
        />

        {/* INFO */}
        <div style={{ padding: 25 }}>
          <h1 style={{ marginBottom: 10 }}>{car.name}</h1>

          <p style={{ color: "#666", marginBottom: 10 }}>
            Type: <strong>{car.type}</strong>
          </p>

          <h2 style={{ color: "#2563eb", marginBottom: 20 }}>
            ₹{car.price}/day
          </h2>

          <p style={{ lineHeight: 1.6, color: "#444" }}>
            Experience luxury and performance with the {car.name}. 
            Perfect for city rides, road trips, and premium travel comfort.
          </p>

          {/* FEATURES (static example) */}
          <ul style={{ marginTop: 20, paddingLeft: 18, color: "#555" }}>
            <li>Automatic Transmission</li>
            <li>Air Conditioning</li>
            <li>Premium Interior</li>
            <li>Fuel Efficient</li>
          </ul>

          {/* ACTION BUTTONS */}
          <div style={{ marginTop: 25, display: "flex", gap: 10 }}>
            <button
              onClick={() => navigate("/contact", { state: { car } })}
              style={{
                background: "#2563eb",
                color: "white",
                border: "none",
                padding: "10px 16px",
                borderRadius: 8,
                cursor: "pointer",
              }}
            >
              Book Now
            </button>

            <button
              onClick={() => alert("Added to wishlist ❤️")}
              style={{
                background: "white",
                border: "1px solid #ddd",
                padding: "10px 16px",
                borderRadius: 8,
                cursor: "pointer",
              }}
            >
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}