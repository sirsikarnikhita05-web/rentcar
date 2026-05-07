import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const navigate = useNavigate();

  const links = [
    { path: "/", label: "Home" },
    { path: "/fleet", label: "Fleet" },
    { path: "/offers", label: "Offers" },
    { path: "/how-it-works", label: "How It Works" },
    { path: "/faq", label: "FAQ" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 20px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            cursor: "pointer",
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              background: "linear-gradient(135deg,#2563eb,#1d4ed8)",
              borderRadius: 8,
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
            }}
          >
            DriveLux
          </span>
        </div>

        {/* Desktop Links */}
        <div
          style={{
            display: "flex",
            gap: 6,
            alignItems: "center",
          }}
          className="desktop-nav"
        >
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              style={({ isActive }) => ({
                padding: "8px 14px",
                borderRadius: 8,
                textDecoration: "none",
                fontSize: 14,
                fontWeight: 500,
                color: isActive ? "#2563eb" : "#4a4a6a",
                background: isActive ? "#eff6ff" : "transparent",
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={() => navigate("/fleet")}
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: 10,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Book Now
        </button>

        {/* Mobile Menu Button */}
        <div
          onClick={() => setMobileMenu(!mobileMenu)}
          style={{
            display: "none",
            fontSize: 24,
            cursor: "pointer",
          }}
          className="mobile-toggle"
        >
          ☰
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: 16,
            gap: 10,
            borderTop: "1px solid #eee",
            background: "white",
          }}
        >
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenu(false)}
              style={({ isActive }) => ({
                padding: "10px",
                borderRadius: 8,
                textDecoration: "none",
                color: isActive ? "#2563eb" : "#4a4a6a",
                background: isActive ? "#eff6ff" : "transparent",
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}

      {/* Responsive CSS */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
    </nav>
  );
}

