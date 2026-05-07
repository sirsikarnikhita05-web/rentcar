import { useNavigate } from "react-router-dom";

export default function Offers() {
  const navigate = useNavigate();

  const offers = [
    {
      id: 1,
      title: "Weekend Special",
      discount: "20% OFF",
      description: "Get 20% off on all luxury cars for weekend bookings.",
      code: "WEEKEND20",
      color: "#2563eb",
    },
    {
      id: 2,
      title: "First Ride Deal",
      discount: "15% OFF",
      description: "New users get exclusive discount on first booking.",
      code: "FIRST15",
      color: "#16a34a",
    },
    {
      id: 3,
      title: "Luxury Upgrade",
      discount: "₹1000 OFF",
      description: "Flat discount on premium and sports cars.",
      code: "LUX1000",
      color: "#f59e0b",
    },
    {
      id: 4,
      title: "Monthly Saver",
      discount: "25% OFF",
      description: "Save more on monthly rental plans.",
      code: "MONTH25",
      color: "#ef4444",
    },
  ];

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 20px" }}>
      {/* HEADER */}
      <h1 style={{ textAlign: "center", fontSize: 36, marginBottom: 10 }}>
        Special Offers
      </h1>

      <p style={{ textAlign: "center", color: "#666", marginBottom: 40 }}>
        Grab the best deals on luxury car rentals
      </p>

      {/* OFFERS GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 20,
        }}
      >
        {offers.map((offer) => (
          <div
            key={offer.id}
            style={{
              borderRadius: 16,
              padding: 20,
              background: "white",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
              borderTop: `5px solid ${offer.color}`,
              transition: "transform 0.2s",
            }}
          >
            {/* DISCOUNT BADGE */}
            <div
              style={{
                display: "inline-block",
                background: offer.color,
                color: "white",
                padding: "5px 10px",
                borderRadius: 20,
                fontSize: 12,
                marginBottom: 10,
              }}
            >
              {offer.discount}
            </div>

            {/* TITLE */}
            <h3 style={{ margin: "10px 0" }}>{offer.title}</h3>

            {/* DESCRIPTION */}
            <p style={{ color: "#666", fontSize: 14, lineHeight: 1.5 }}>
              {offer.description}
            </p>

            {/* CODE BOX */}
            <div
              style={{
                marginTop: 15,
                padding: 10,
                background: "#f3f4f6",
                borderRadius: 8,
                fontSize: 13,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>
                Code: <strong>{offer.code}</strong>
              </span>

              <button
                onClick={() => navigator.clipboard.writeText(offer.code)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#2563eb",
                  cursor: "pointer",
                  fontSize: 12,
                }}
              >
                Copy
              </button>
            </div>

            {/* CTA */}
            <button
              onClick={() => navigate("/fleet")}
              style={{
                marginTop: 15,
                width: "100%",
                padding: "10px",
                background: offer.color,
                color: "white",
                border: "none",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: 500,
              }}
            >
              Book Now
            </button>
          </div>
        ))}
      </div>

      {/* FOOTER CTA */}
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <button
          onClick={() => navigate("/fleet")}
          style={{
            padding: "12px 20px",
            borderRadius: 10,
            border: "none",
            background: "#111827",
            color: "white",
            cursor: "pointer",
          }}
        >
          Explore Fleet
        </button>
      </div>
    </div>
  );
}