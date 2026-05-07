import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How do I book a car?",
      answer:
        "You can browse our fleet, select a car, and click 'Book Now'. Fill in your details on the contact page to confirm your booking.",
    },
    {
      question: "What documents are required?",
      answer:
        "You need a valid driving license and a government-issued ID proof to rent a car.",
    },
    {
      question: "Is fuel included in the rental price?",
      answer:
        "No, fuel is not included. Cars are provided with a certain fuel level and should be returned with the same level.",
    },
    {
      question: "Can I cancel my booking?",
      answer:
        "Yes, you can cancel your booking up to 24 hours before pickup without any charges.",
    },
    {
      question: "Do you offer long-term rentals?",
      answer:
        "Yes, we offer weekly and monthly rental plans with discounted pricing.",
    },
  ];

  useEffect(() => {
  const interval = setInterval(() => {
    setOpenIndex((prev) => (prev + 1) % faqs.length);
  }, 3000); // 3 seconds auto change

  return () => clearInterval(interval);
}, []);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "40px 20px" }}>
      {/* HEADER */}
      <h1 style={{ textAlign: "center", fontSize: 36, marginBottom: 10 }}>
        Frequently Asked Questions
      </h1>

      <p style={{ textAlign: "center", color: "#666", marginBottom: 40 }}>
        Find answers to common questions about our car rental service
      </p>

      {/* FAQ LIST */}
      <div>
        {faqs.map((faq, index) => (
          <div
            key={index}
            style={{
              marginBottom: 15,
              borderRadius: 10,
              border: "1px solid #e5e7eb",
              overflow: "hidden",
              background: "white",
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            }}
          >
            {/* QUESTION */}
            <button
              // onClick={() => toggleFAQ(index)}
              onClick={() => setOpenIndex(index)}
              style={{
                width: "100%",
                textAlign: "left",
                padding: "15px 20px",
                background: openIndex === index ? "#f3f4f6" : "white",
                border: "none",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: 15,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              {faq.question}
              <span style={{ fontSize: 18 }}>
                {openIndex === index ? "−" : "+"}
              </span>
            </button>

            {/* ANSWER */}
            {openIndex === index && (
              <div
                style={{
                  padding: "15px 20px",
                  color: "#555",
                  fontSize: 14,
                  lineHeight: 1.6,
                  borderTop: "1px solid #eee",
                }}
              >
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* FOOTER CTA */}
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <p style={{ color: "#666", marginBottom: 10 }}>
          Still have questions?
        </p>

        <button
          onClick={() => (window.location.href = "/contact")}
          style={{
            padding: "12px 18px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          Contact Support
        </button>
      </div>
    </div>
  );
}