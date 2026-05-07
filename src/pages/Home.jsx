import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: "sans-serif" }}>
      {/* HERO SECTION */}
      <section
        style={{
          height: "90vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          textAlign: "center",
          padding: "0 20px",
        }}
      >
        <div style={{ maxWidth: 800 }}>
          <h1 style={{ fontSize: 52, marginBottom: 20 }}>
            Drive Luxury. Experience Freedom.
          </h1>

          <p style={{ fontSize: 18, opacity: 0.9, marginBottom: 30 }}>
            Premium cars, flexible rentals, and unforgettable journeys — all in one place.
          </p>

          <button
            onClick={() => navigate("/fleet")}
            style={{
              background: "#2563eb",
              color: "white",
              padding: "14px 26px",
              borderRadius: 10,
              border: "none",
              fontSize: 16,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Explore Fleet
          </button>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section style={{ padding: "80px 20px", maxWidth: 1100, margin: "0 auto" }}>
        <h2 style={{ textAlign: "center", fontSize: 32, marginBottom: 50 }}>
          Why Choose DriveLux?
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: 30,
          }}
        >
          {[
            {
              title: "Luxury Fleet",
              desc: "Choose from premium sedans, SUVs, and sports cars.",
              icon: "🚘",
            },
            {
              title: "Easy Booking",
              desc: "Book your ride in just a few clicks, anytime, anywhere.",
              icon: "⚡",
            },
            {
              title: "Affordable Rates",
              desc: "Transparent pricing with no hidden charges.",
              icon: "💰",
            },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                padding: 20,
                borderRadius: 12,
                background: "#f9fafb",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 32 }}>{item.icon}</div>
              <h3 style={{ margin: "10px 0" }}>{item.title}</h3>
              <p style={{ color: "#555" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        style={{
          padding: "80px 20px",
          background: "#f3f4f6",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: 32, marginBottom: 40 }}>How It Works</h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 30,
          }}
        >
          {[
            { step: "1", title: "Choose Car" },
            { step: "2", title: "Book Online" },
            { step: "3", title: "Enjoy Ride" },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                width: 200,
                padding: 20,
                background: "white",
                borderRadius: 12,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "#2563eb",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 10px",
                  fontWeight: "bold",
                }}
              >
                {item.step}
              </div>
              <h4>{item.title}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section
        style={{
          padding: "80px 20px",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: 28, marginBottom: 20 }}>
          Ready to hit the road?
        </h2>

        <button
          onClick={() => navigate("/fleet")}
          style={{
            background: "#2563eb",
            color: "white",
            padding: "14px 26px",
            borderRadius: 10,
            border: "none",
            fontSize: 16,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Browse Cars
        </button>
      </section>
    </div>
  );
}