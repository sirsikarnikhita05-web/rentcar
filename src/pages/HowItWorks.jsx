export default function HowItWorks() {
  const steps = [
    {
      id: 1,
      title: "Choose Your Car",
      description:
        "Browse our premium fleet and select the car that suits your journey.",
      icon: "🚗",
    },
    {
      id: 2,
      title: "Book Online",
      description:
        "Fill in your details and confirm your booking in just a few clicks.",
      icon: "📝",
    },
    {
      id: 3,
      title: "Get Confirmation",
      description:
        "Receive instant booking confirmation with all trip details.",
      icon: "📩",
    },
    {
      id: 4,
      title: "Enjoy Your Ride",
      description:
        "Pick up your car and enjoy a smooth, luxury driving experience.",
      icon: "🏁",
    },
  ];

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 20px" }}>
      {/* HEADER */}
      <h1 style={{ textAlign: "center", fontSize: 36, marginBottom: 10 }}>
        How It Works
      </h1>

      <p style={{ textAlign: "center", color: "#666", marginBottom: 40 }}>
        Renting a car is simple, fast, and hassle-free
      </p>

      {/* STEPS GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 20,
        }}
      >
        {steps.map((step) => (
          <div
            key={step.id}
            style={{
              background: "white",
              borderRadius: 16,
              padding: 25,
              textAlign: "center",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
              transition: "transform 0.2s",
            }}
          >
            {/* ICON */}
            <div style={{ fontSize: 40, marginBottom: 10 }}>
              {step.icon}
            </div>

            {/* STEP NUMBER */}
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: "50%",
                background: "#2563eb",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 10px",
                fontSize: 14,
                fontWeight: "bold",
              }}
            >
              {step.id}
            </div>

            {/* TITLE */}
            <h3 style={{ marginBottom: 10 }}>{step.title}</h3>

            {/* DESCRIPTION */}
            <p style={{ color: "#666", fontSize: 14, lineHeight: 1.5 }}>
              {step.description}
            </p>
          </div>
        ))}
      </div>

      {/* CTA SECTION */}
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <h3 style={{ marginBottom: 10 }}>Ready to start your journey?</h3>

        <button
          onClick={() => (window.location.href = "/fleet")}
          style={{
            padding: "12px 20px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            fontWeight: 500,
          }}
        >
          Explore Cars
        </button>
      </div>
    </div>
  );
}