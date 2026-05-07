import { useState } from "react";
import { useLocation } from "react-router-dom";

export default function Contact() {
  const location = useLocation();
  const selectedCar = location.state?.car;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone) {
      alert("Please fill required fields");
      return;
    }

    console.log("Booking Request:", {
      ...formData,
      car: selectedCar,
    });

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: "center", padding: 60 }}>
        <h2>🎉 Booking Request Sent!</h2>
        <p>Our team will contact you shortly.</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 40 }}>
      {/* HEADER */}
      <h1 style={{ textAlign: "center", marginBottom: 10 }}>
        Contact & Booking
      </h1>

      <p style={{ textAlign: "center", color: "#666", marginBottom: 30 }}>
        Fill the form below to book your car
      </p>

      {/* SELECTED CAR INFO */}
      {selectedCar && (
        <div
          style={{
            background: "#f3f4f6",
            padding: 15,
            borderRadius: 10,
            marginBottom: 20,
          }}
        >
          <strong>Selected Car:</strong> {selectedCar.name} ({selectedCar.type}) - ₹
          {selectedCar.price}/day
        </div>
      )}

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gap: 15,
          background: "white",
          padding: 25,
          borderRadius: 12,
          boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name *"
          value={formData.name}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number *"
          value={formData.phone}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="email"
          name="email"
          placeholder="Email (optional)"
          value={formData.email}
          onChange={handleChange}
          style={inputStyle}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="4"
          value={formData.message}
          onChange={handleChange}
          style={{ ...inputStyle, resize: "none" }}
        />

        <button
          type="submit"
          style={{
            padding: 12,
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Submit Booking Request
        </button>
      </form>

      {/* INFO SECTION */}
      <div style={{ marginTop: 30, color: "#666", fontSize: 14 }}>
        <p>📍 We respond within 1–2 hours</p>
        <p>📞 Support: +91-XXXXXXXXXX</p>
        <p>📧 Email: support@carrental.com</p>
      </div>
    </div>
  );
}

// reusable input style
const inputStyle = {
  padding: 12,
  borderRadius: 8,
  border: "1px solid #ddd",
  fontSize: 14,
};