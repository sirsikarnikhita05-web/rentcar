import React from "react";

const FOOTER_LINKS = [
  {
    title: "Company",
    links: ["About Us", "Careers", "Press", "Blog"],
  },
  {
    title: "Services",
    links: ["Fleet", "Offers", "Corporate", "Airport Pickup"],
  },
  {
    title: "Support",
    links: ["FAQ", "Contact", "Help Center", "Safety"],
  },
];

export default function Footer({ page, onNavigate }) {
  return (
    <footer
      style={{
        background: "#0f172a",
        color: "rgba(255,255,255,0.7)",
        padding: "60px 24px 30px",
        marginTop: 80,
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: 40,
            marginBottom: 48,
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  background: "linear-gradient(135deg,#2563eb,#1d4ed8)",
                  borderRadius: 9,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: 18,
                }}
              >
                🚗
              </div>
              <span
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 20,
                  fontWeight: 700,
                  color: "white",
                }}
              >
                DriveLux
              </span>
            </div>

            <p style={{ fontSize: 14, lineHeight: 1.8, maxWidth: 280 }}>
              Premium car rental services across India. We bring you the finest
              vehicles for every journey.
            </p>
          </div>

          {/* Links */}
          {FOOTER_LINKS.map((section) => (
            <div key={section.title}>
              <h4
                style={{
                  color: "white",
                  fontWeight: 700,
                  marginBottom: 16,
                  fontSize: 14,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                {section.title}
              </h4>

              {section.links.map((link) => {
                const isActive =
                  (link === "Fleet" && page === "fleet") ||
                  (link === "Offers" && page === "offers") ||
                  (link === "FAQ" && page === "faq") ||
                  (link === "Contact" && page === "contact") ||
                  (link === "About Us" && page === "home");

                return (
                  <p
                    key={link}
                    onClick={() => {
                      if (link === "Fleet") onNavigate("fleet");
                      if (link === "Offers") onNavigate("offers");
                      if (link === "FAQ") onNavigate("faq");
                      if (link === "Contact") onNavigate("contact");
                      if (link === "About Us") onNavigate("home");
                    }}
                    style={{
                      fontSize: 14,
                      marginBottom: 10,
                      cursor: "pointer",
                      transition: "color 0.2s",
                      color: isActive
                        ? "#60a5fa"
                        : "rgba(255,255,255,0.7)",
                      fontWeight: isActive ? 600 : 400,
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.color = "white")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.color = isActive
                        ? "#60a5fa"
                        : "rgba(255,255,255,0.7)")
                    }
                  >
                    {link}
                  </p>
                );
              })}
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <p style={{ fontSize: 13 }}>© 2026 DriveLux. All rights reserved.</p>
          <p style={{ fontSize: 13 }}>Made with ❤️ in India</p>
        </div>
      </div>
    </footer>
  );
}