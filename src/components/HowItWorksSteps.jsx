import { STEPS } from "../data/steps";

export default function HowItWorksSteps({ dark = false }) {
  const textColor = dark ? "rgba(255,255,255,0.85)" : "#4a4a6a";
  const titleColor = dark ? "white" : "#1a1a2e";
  const connColor = dark ? "rgba(255,255,255,0.15)" : "#dbeafe";

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        position: "relative",
        gap: 0,
      }}
    >
      {/* Connector line */}
      <div
        style={{
          position: "absolute",
          top: 36,
          left: "12.5%",
          right: "12.5%",
          height: 2,
          background: connColor,
          zIndex: 0,
        }}
      />

      {STEPS.map((step, index) => (
        <div
          key={step.title}
          style={{
            textAlign: "center",
            padding: "0 16px",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Icon circle */}
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: dark ? "rgba(37,99,235,0.2)" : "#eff6ff",
              border: `2px solid ${
                dark ? "rgba(96,165,250,0.4)" : "#bfdbfe"
              }`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              fontSize: 28,
            }}
          >
            {step.icon}
          </div>

          {/* Step label */}
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "#2563eb",
              marginBottom: 6,
              textTransform: "uppercase",
              letterSpacing: "0.07em",
            }}
          >
            Step {index + 1}
          </div>

          {/* Title */}
          <h4
            style={{
              fontSize: 17,
              fontWeight: 700,
              color: titleColor,
              marginBottom: 10,
            }}
          >
            {step.title}
          </h4>

          {/* Description */}
          <p
            style={{
              fontSize: 13,
              color: textColor,
              lineHeight: 1.7,
            }}
          >
            {step.desc}
          </p>
        </div>
      ))}
    </div>
  );
}