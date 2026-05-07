import { useState } from "react";

const CARS = [
  { id: 1, name: "BMW 5 Series", type: "Sedan", price: 89, seats: 5, fuel: "Petrol", transmission: "Automatic", ac: true, rating: 4.9, image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80", tags: ["Premium", "Popular"] },
  { id: 2, name: "Mercedes GLE", type: "SUV", price: 120, seats: 7, fuel: "Diesel", transmission: "Automatic", ac: true, rating: 4.8, image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&q=80", tags: ["Luxury"] },
  { id: 3, name: "Audi A4", type: "Sedan", price: 79, seats: 5, fuel: "Petrol", transmission: "Automatic", ac: true, rating: 4.7, image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80", tags: ["Business"] },
  { id: 4, name: "Tesla Model 3", type: "Electric", price: 95, seats: 5, fuel: "Electric", transmission: "Automatic", ac: true, rating: 5.0, image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80", tags: ["Eco", "Popular"] },
  { id: 5, name: "Range Rover Sport", type: "SUV", price: 145, seats: 5, fuel: "Diesel", transmission: "Automatic", ac: true, rating: 4.9, image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&q=80", tags: ["Luxury", "4WD"] },
  { id: 6, name: "Porsche Cayenne", type: "SUV", price: 160, seats: 5, fuel: "Petrol", transmission: "Automatic", ac: true, rating: 4.8, image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80", tags: ["Premium"] },
  { id: 7, name: "Toyota Camry", type: "Sedan", price: 55, seats: 5, fuel: "Hybrid", transmission: "Automatic", ac: true, rating: 4.6, image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&q=80", tags: ["Eco", "Value"] },
  { id: 8, name: "Jeep Wrangler", type: "SUV", price: 85, seats: 4, fuel: "Petrol", transmission: "Manual", ac: true, rating: 4.5, image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&q=80", tags: ["Adventure", "4WD"] },
];

const FAQS = [
  { q: "What documents do I need to rent a car?", a: "You'll need a valid driver's license, a government-issued ID (passport or national ID), and a credit or debit card in your name. International renters may also need an International Driving Permit." },
  { q: "Is there a minimum age requirement?", a: "The minimum age to rent a car is 21 years. Drivers between 21–25 may be subject to a young driver surcharge. Premium vehicles require drivers to be at least 25 years old." },
  { q: "What is your cancellation policy?", a: "Free cancellation up to 48 hours before your pickup time. Cancellations within 48 hours are subject to a 20% fee. No-shows are charged the full rental amount." },
  { q: "Is fuel included in the price?", a: "Our cars are provided with a full tank of fuel. You're expected to return the vehicle with a full tank. Alternatively, you can opt for our prepaid fuel option at the time of booking." },
  { q: "Does the rental include insurance?", a: "Basic third-party liability insurance is included in all rentals. We offer optional Collision Damage Waiver (CDW) and Super CDW packages for comprehensive coverage." },
  { q: "Can I add an additional driver?", a: "Yes, additional drivers can be added at the counter for ₹500/day per driver. All additional drivers must meet the same age and license requirements as the primary driver." },
  { q: "What happens if I return the car late?", a: "A grace period of 1 hour is provided. After that, an additional half-day charge applies. Returns more than 3 hours late incur a full extra day charge." },
];

const OFFERS = [
  { title: "Weekend Warrior", discount: "25% OFF", desc: "Book any SUV for weekends and save big. Perfect for getaways.", code: "WKND25", bg: "#0f172a", accent: "#f97316", valid: "Valid till May 31" },
  { title: "Early Bird Special", discount: "20% OFF", desc: "Book 7+ days in advance and get 20% off any vehicle class.", code: "EARLY20", bg: "#1e3a5f", accent: "#38bdf8", valid: "Valid till June 15" },
  { title: "Electric Experience", discount: "₹500 OFF", desc: "Try our EV fleet. Get ₹500 off your first electric car rental.", code: "GOGREEN", bg: "#14532d", accent: "#4ade80", valid: "Ongoing offer" },
  { title: "Corporate Rate", discount: "30% OFF", desc: "Register your business for exclusive monthly rates and billing.", code: "CORP30", bg: "#3b0764", accent: "#e879f9", valid: "For verified businesses" },
];

const STEPS = [
  { icon: "🔍", title: "Search", desc: "Enter your location, dates, and preferred car type to see available vehicles." },
  { icon: "📋", title: "Book", desc: "Choose your car, add extras, and confirm your booking in under 2 minutes." },
  { icon: "🚗", title: "Pick Up", desc: "Show your booking confirmation at the counter and drive away." },
  { icon: "🏁", title: "Drive", desc: "Enjoy your journey. Return the car on time and we'll handle the rest." },
];

const OFFICES = [
  { city: "Bangalore", address: "No. 12, MG Road, Bangalore – 560001", phone: "+91 80 4567 8900" },
  { city: "Mumbai", address: "Level 4, BKC Square, Bandra East – 400051", phone: "+91 22 6789 0123" },
  { city: "Delhi", address: "Plot 7, Connaught Place, New Delhi – 110001", phone: "+91 11 2345 6789" },
];

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedCar, setSelectedCar] = useState(null);
  const [filters, setFilters] = useState({ type: "All", fuel: "All", maxPrice: 200, transmission: "All" });
  const [openFaq, setOpenFaq] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState({ location: "", start: "", end: "", type: "All" });
  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [contactSent, setContactSent] = useState(false);
  const [bookingPanel, setBookingPanel] = useState({ days: 3, insurance: false, gps: false });

  const nav = (p) => { setPage(p); setMobileMenu(false); window.scrollTo(0, 0); };
  const openCar = (car) => { setSelectedCar(car); setPage("detail"); window.scrollTo(0, 0); };

  const filteredCars = CARS.filter(c =>
    (filters.type === "All" || c.type === filters.type) &&
    (filters.fuel === "All" || c.fuel === filters.fuel) &&
    (filters.transmission === "All" || c.transmission === filters.transmission) &&
    c.price <= filters.maxPrice
  );

  const totalPrice = selectedCar
    ? selectedCar.price * bookingPanel.days + (bookingPanel.insurance ? 20 * bookingPanel.days : 0) + (bookingPanel.gps ? 5 * bookingPanel.days : 0)
    : 0;

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: "#f8f9fb", minHeight: "100vh", color: "#1a1a2e" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Playfair+Display:wght@700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #f8f9fb; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #f1f1f1; } ::-webkit-scrollbar-thumb { background: #c5c5d2; border-radius: 3px; }
        .nav-link { cursor: pointer; padding: 8px 16px; border-radius: 8px; font-size: 14px; font-weight: 500; color: #4a4a6a; transition: all 0.2s; text-decoration: none; }
        .nav-link:hover { background: #f0f0f8; color: #2563eb; }
        .nav-link.active { color: #2563eb; background: #eff6ff; }
        .btn-primary { background: #2563eb; color: white; border: none; padding: 12px 28px; border-radius: 10px; font-size: 15px; font-weight: 600; cursor: pointer; transition: all 0.2s; letter-spacing: 0.01em; }
        .btn-primary:hover { background: #1d4ed8; transform: translateY(-1px); box-shadow: 0 8px 20px rgba(37,99,235,0.3); }
        .btn-outline { background: transparent; color: #2563eb; border: 1.5px solid #2563eb; padding: 11px 26px; border-radius: 10px; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
        .btn-outline:hover { background: #eff6ff; }
        .card { background: white; border-radius: 16px; box-shadow: 0 2px 16px rgba(0,0,0,0.06); overflow: hidden; transition: all 0.25s; border: 1px solid rgba(0,0,0,0.04); }
        .card:hover { box-shadow: 0 8px 32px rgba(0,0,0,0.12); transform: translateY(-3px); }
        .tag { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; letter-spacing: 0.04em; }
        .input-field { width: 100%; padding: 12px 16px; border: 1.5px solid #e2e4ec; border-radius: 10px; font-size: 14px; font-family: inherit; background: white; transition: border 0.2s; outline: none; color: #1a1a2e; }
        .input-field:focus { border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37,99,235,0.1); }
        .section-title { font-family: 'Playfair Display', serif; font-size: 36px; font-weight: 700; color: #1a1a2e; line-height: 1.2; }
        .section-sub { font-size: 16px; color: #6b6b8a; margin-top: 10px; line-height: 1.7; }
        .chip { display: inline-flex; align-items: center; gap: 5px; padding: 6px 14px; border-radius: 8px; font-size: 13px; border: 1.5px solid #e2e4ec; cursor: pointer; transition: all 0.2s; background: white; font-weight: 500; color: #4a4a6a; }
        .chip.active { background: #2563eb; border-color: #2563eb; color: white; }
        .chip:hover:not(.active) { border-color: #2563eb; color: #2563eb; }
        .accordion-item { border-bottom: 1px solid #eee; }
        .accordion-header { width: 100%; text-align: left; padding: 20px 0; background: none; border: none; font-size: 16px; font-weight: 600; color: #1a1a2e; cursor: pointer; display: flex; justify-content: space-between; align-items: center; font-family: inherit; }
        .accordion-body { font-size: 15px; color: #6b6b8a; line-height: 1.8; padding-bottom: 20px; }
        .star { color: #f59e0b; font-size: 13px; }
        @keyframes fadeUp { from { opacity:0; transform: translateY(24px); } to { opacity:1; transform: translateY(0); } }
        .fade-up { animation: fadeUp 0.5s ease forwards; }
        @keyframes shimmer { 0%,100% { opacity:0.6; } 50% { opacity:1; } }
        .hero-badge { animation: shimmer 3s ease infinite; }
      `}</style>

      {/* NAVBAR */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(255,255,255,0.95)", backdropFilter: "blur(10px)", borderBottom: "1px solid rgba(0,0,0,0.06)", padding: "0 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div onClick={() => nav("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, background: "linear-gradient(135deg,#2563eb,#1d4ed8)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 18 }}>🚗</div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: "#1a1a2e" }}>DriveLux</span>
          </div>
          <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
            {[["home","Home"],["fleet","Fleet"],["offers","Offers"],["how-it-works","How It Works"],["faq","FAQ"],["contact","Contact"]].map(([p,l]) => (
              <span key={p} className={`nav-link${page===p?" active":""}`} onClick={() => nav(p)}>{l}</span>
            ))}
          </div>
          <button className="btn-primary" style={{ padding: "9px 20px", fontSize: 13 }} onClick={() => nav("fleet")}>Book Now</button>
        </div>
      </nav>

      {/* ───────── HOME PAGE ───────── */}
      {page === "home" && (
        <div>
          {/* Hero */}
          <div style={{ position: "relative", minHeight: "90vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: "url(https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1600&q=90) center/cover no-repeat" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(15,23,42,0.88) 0%, rgba(15,23,42,0.6) 55%, rgba(15,23,42,0.2) 100%)" }} />
            <div style={{ position: "relative", maxWidth: 1200, margin: "0 auto", padding: "0 24px", width: "100%" }}>
              <div style={{ maxWidth: 620 }} className="fade-up">
                <div className="hero-badge tag" style={{ background: "rgba(37,99,235,0.25)", color: "#93c5fd", border: "1px solid rgba(37,99,235,0.4)", marginBottom: 20, backdropFilter: "blur(8px)" }}>✦ Premium Fleet Available Now</div>
                <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(42px,6vw,72px)", fontWeight: 700, color: "white", lineHeight: 1.1, marginBottom: 20 }}>
                  Drive Your<br /><span style={{ color: "#60a5fa" }}>Perfect</span> Car
                </h1>
                <p style={{ fontSize: 18, color: "rgba(255,255,255,0.75)", lineHeight: 1.7, marginBottom: 40, maxWidth: 480 }}>
                  Luxury, comfort, and freedom. Choose from 200+ premium vehicles for every occasion.
                </p>
                {/* Search Bar */}
                <div style={{ background: "rgba(255,255,255,0.97)", borderRadius: 16, padding: 20, boxShadow: "0 20px 60px rgba(0,0,0,0.3)", display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr auto", gap: 12, alignItems: "end" }}>
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 6 }}>📍 Pickup Location</label>
                    <input className="input-field" placeholder="City, airport..." value={search.location} onChange={e => setSearch({...search, location: e.target.value})} />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 6 }}>📅 Start Date</label>
                    <input type="date" className="input-field" value={search.start} onChange={e => setSearch({...search, start: e.target.value})} />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 6 }}>📅 End Date</label>
                    <input type="date" className="input-field" value={search.end} onChange={e => setSearch({...search, end: e.target.value})} />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 6 }}>🚘 Car Type</label>
                    <select className="input-field" value={search.type} onChange={e => setSearch({...search, type: e.target.value})}>
                      <option>All</option><option>Sedan</option><option>SUV</option><option>Electric</option>
                    </select>
                  </div>
                  <button className="btn-primary" style={{ whiteSpace: "nowrap", height: 48 }} onClick={() => nav("fleet")}>Search Cars →</button>
                </div>
              </div>
            </div>
            {/* Stats */}
            <div style={{ position: "absolute", bottom: 0, right: 0, display: "flex", gap: 0, background: "rgba(255,255,255,0.07)", backdropFilter: "blur(10px)", borderTopLeftRadius: 16, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", borderRight: "none", borderBottom: "none" }}>
              {[["200+","Vehicles"],["50K+","Happy Clients"],["15+","Cities"],["4.9★","Rating"]].map(([n,l]) => (
                <div key={l} style={{ padding: "18px 28px", borderRight: "1px solid rgba(255,255,255,0.1)", textAlign: "center" }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: "white" }}>{n}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Cars */}
          <section style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px 40px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
              <div>
                <p style={{ fontSize: 13, fontWeight: 700, color: "#2563eb", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Our Fleet</p>
                <h2 className="section-title">Featured Vehicles</h2>
              </div>
              <button className="btn-outline" onClick={() => nav("fleet")}>View All Cars →</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
              {CARS.slice(0, 4).map(car => (
                <CarCard key={car.id} car={car} onSelect={openCar} />
              ))}
            </div>
          </section>

          {/* How It Works Preview */}
          <section style={{ background: "#1a1a2e", padding: "80px 24px", marginTop: 40 }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
              <div style={{ textAlign: "center", marginBottom: 50 }}>
                <p style={{ fontSize: 13, fontWeight: 700, color: "#60a5fa", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Simple Process</p>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, color: "white" }}>How It Works</h2>
              </div>
              <HowItWorksSteps dark />
              <div style={{ textAlign: "center", marginTop: 48 }}>
                <button className="btn-primary" onClick={() => nav("fleet")}>Start Your Journey</button>
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px" }}>
            <div style={{ textAlign: "center", marginBottom: 50 }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#2563eb", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Reviews</p>
              <h2 className="section-title">What Our Clients Say</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
              {[
                { name: "Priya S.", role: "Business Traveler", text: "Absolutely seamless experience. The BMW I rented was spotless and the pickup was effortless. DriveLux has earned a loyal customer!", rating: 5 },
                { name: "Arjun M.", role: "Family Trip", text: "Rented the Range Rover for our Coorg trip. The car was in perfect condition, the price was fair, and customer support was responsive.", rating: 5 },
                { name: "Neha K.", role: "Weekend Getaway", text: "Love the Tesla option. Clean, fast, and such a joy to drive. The app-based unlock feature was a cherry on top.", rating: 5 },
              ].map(t => (
                <div key={t.name} className="card" style={{ padding: 28 }}>
                  <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>{"★★★★★".split("").map((s,i) => <span key={i} className="star">{s}</span>)}</div>
                  <p style={{ fontSize: 15, color: "#4a4a6a", lineHeight: 1.8, marginBottom: 20 }}>"{t.text}"</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 15 }}>{t.name[0]}</div>
                    <div><div style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</div><div style={{ fontSize: 12, color: "#9ca3af" }}>{t.role}</div></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ───────── FLEET PAGE ───────── */}
      {page === "fleet" && (
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }}>
          <div style={{ marginBottom: 36 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#2563eb", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>Browse</p>
            <h1 className="section-title">Our Fleet</h1>
            <p className="section-sub">Choose from our curated selection of premium vehicles.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 32 }}>
            {/* Sidebar Filters */}
            <div style={{ background: "white", borderRadius: 16, padding: 24, boxShadow: "0 2px 16px rgba(0,0,0,0.06)", height: "fit-content", position: "sticky", top: 80 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 24, color: "#1a1a2e" }}>Filters</h3>
              <FilterGroup label="Car Type" options={["All","Sedan","SUV","Electric"]} val={filters.type} onChange={v => setFilters({filters, type: v})} />
              <FilterGroup label="Fuel Type" options={["All","Petrol","Diesel","Electric","Hybrid"]} val={filters.fuel} onChange={v => setFilters({filters, fuel: v})} />
              <FilterGroup label="Transmission" options={["All","Automatic","Manual"]} val={filters.transmission} onChange={v => setFilters({filters, transmission: v})} />
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 12 }}>Max Price</div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 13, color: "#6b6b8a" }}>₹0</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#2563eb" }}>₹{filters.maxPrice}/day</span>
                </div>
                <input type="range" min="40" max="200" value={filters.maxPrice} onChange={e => setFilters({filters, maxPrice: +e.target.value})} style={{ width: "100%", accentColor: "#2563eb" }} />
              </div>
              <button className="btn-outline" style={{ width: "100%", fontSize: 13 }} onClick={() => setFilters({ type:"All", fuel:"All", maxPrice: 200, transmission:"All" })}>Reset Filters</button>
            </div>
            {/* Car Grid */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <span style={{ fontSize: 14, color: "#6b6b8a" }}><b style={{ color: "#1a1a2e" }}>{filteredCars.length}</b> vehicles found</span>
                <select className="input-field" style={{ width: "auto", padding: "8px 14px", fontSize: 13 }}>
                  <option>Sort: Price Low–High</option><option>Sort: Price High–Low</option><option>Sort: Rating</option>
                </select>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 22 }}>
                {filteredCars.map(car => <CarCard key={car.id} car={car} onSelect={openCar} />)}
              </div>
              {filteredCars.length === 0 && (
                <div style={{ textAlign: "center", padding: "80px 0", color: "#9ca3af" }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
                  <p style={{ fontSize: 16 }}>No cars match your filters. Try adjusting them.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ───────── CAR DETAIL PAGE ───────── */}
      {page === "detail" && selectedCar && (
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }}>
          <button onClick={() => nav("fleet")} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 14, color: "#6b6b8a", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>← Back to Fleet</button>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 32, alignItems: "start" }}>
            <div>
              {/* Image Gallery */}
              <div style={{ borderRadius: 20, overflow: "hidden", marginBottom: 24, height: 380, position: "relative" }}>
                <img src={selectedCar.image} alt={selectedCar.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", top: 16, left: 16, display: "flex", gap: 8 }}>
                  {selectedCar.tags.map(t => <span key={t} className="tag" style={{ background: "rgba(37,99,235,0.85)", color: "white", backdropFilter: "blur(6px)" }}>{t}</span>)}
                </div>
              </div>
              {/* Thumbnails */}
              <div style={{ display: "flex", gap: 12, marginBottom: 32 }}>
                {[selectedCar.image, selectedCar.image + "&sat=-50", selectedCar.image + "&bri=20"].map((img, i) => (
                  <div key={i} style={{ flex: 1, height: 80, borderRadius: 10, overflow: "hidden", border: i === 0 ? "2.5px solid #2563eb" : "2.5px solid transparent", cursor: "pointer" }}>
                    <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                ))}
              </div>

              {/* Info */}
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 34, marginBottom: 8 }}>{selectedCar.name}</h1>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
                <div style={{ display: "flex", gap: 2 }}>{"★★★★★".split("").map((s,i) => <span key={i} className="star">{s}</span>)}</div>
                <span style={{ fontSize: 14, color: "#6b6b8a" }}>{selectedCar.rating} · 128 reviews</span>
                <span className="tag" style={{ background: "#f0fdf4", color: "#15803d" }}>✔ Available</span>
              </div>

              {/* Specs Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 32 }}>
                {[["👥","Seats",selectedCar.seats],["⛽","Fuel",selectedCar.fuel],["⚙️","Transmission",selectedCar.transmission],["❄️","AC","Included"]].map(([icon, label, val]) => (
                  <div key={label} style={{ background: "#f8f9fb", borderRadius: 12, padding: "16px 14px", textAlign: "center", border: "1px solid #e9eaf0" }}>
                    <div style={{ fontSize: 22, marginBottom: 6 }}>{icon}</div>
                    <div style={{ fontSize: 11, color: "#9ca3af", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>{label}</div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#1a1a2e" }}>{val}</div>
                  </div>
                ))}
              </div>

              {/* Features */}
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Included Features</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 10, marginBottom: 32 }}>
                {["Bluetooth Audio","Backup Camera","Sunroof","Heated Seats","Apple CarPlay","Android Auto","Lane Assist","Keyless Entry"].map(f => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "#4a4a6a" }}>
                    <span style={{ color: "#22c55e", fontWeight: 700 }}>✓</span> {f}
                  </div>
                ))}
              </div>

              {/* Rental Terms Accordion */}
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Rental Terms</h3>
              <div style={{ background: "white", borderRadius: 14, padding: "0 24px", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
                {[["Minimum Age","Must be 21+ years with valid license."],["Fuel Policy","Full-to-full. Return with full tank."],["Mileage","Unlimited mileage included."],["Late Return","1 hour grace; extra day charged beyond 3 hours."]].map(([q,a]) => (
                  <AccordionItem key={q} q={q} a={a} open={openFaq===q} toggle={() => setOpenFaq(openFaq===q?null:q)} />
                ))}
              </div>
            </div>

            {/* Sticky Booking Panel */}
            <div style={{ position: "sticky", top: 88 }}>
              <div style={{ background: "white", borderRadius: 20, padding: 28, boxShadow: "0 8px 32px rgba(0,0,0,0.1)", border: "1px solid #e9eaf0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
                  <span style={{ fontSize: 32, fontWeight: 700, color: "#2563eb" }}>₹{selectedCar.price}</span>
                  <span style={{ fontSize: 14, color: "#9ca3af" }}>/day</span>
                </div>
                <div style={{ height: 1, background: "#f0f0f5", margin: "20px 0" }} />

                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 12, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 8 }}>Rental Duration</label>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <button onClick={() => setBookingPanel(b => ({...b, days: Math.max(1, b.days-1)}))} style={{ width: 36, height: 36, borderRadius: 8, border: "1.5px solid #e2e4ec", background: "white", cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
                    <span style={{ fontSize: 18, fontWeight: 700, minWidth: 30, textAlign: "center" }}>{bookingPanel.days}</span>
                    <button onClick={() => setBookingPanel(b => ({...b, days: b.days+1}))} style={{ width: 36, height: 36, borderRadius: 8, border: "1.5px solid #e2e4ec", background: "white", cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
                    <span style={{ fontSize: 14, color: "#9ca3af" }}>days</span>
                  </div>
                </div>

                {[["insurance","Collision Insurance", "₹20/day"],["gps","GPS Navigation","₹5/day"]].map(([key, label, price]) => (
                  <label key={key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", background: "#f8f9fb", borderRadius: 10, marginBottom: 10, cursor: "pointer", border: bookingPanel[key] ? "1.5px solid #2563eb" : "1.5px solid transparent" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <input type="checkbox" checked={bookingPanel[key]} onChange={e => setBookingPanel(b => ({...b, [key]: e.target.checked}))} style={{ accentColor: "#2563eb", width: 16, height: 16 }} />
                      <span style={{ fontSize: 14, fontWeight: 500 }}>{label}</span>
                    </div>
                    <span style={{ fontSize: 13, color: "#2563eb", fontWeight: 600 }}>{price}</span>
                  </label>
                ))}

                <div style={{ height: 1, background: "#f0f0f5", margin: "20px 0" }} />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>Total</span>
                  <div style={{ textAlign: "right" }}>
                    <span style={{ fontSize: 24, fontWeight: 700, color: "#1a1a2e" }}>₹{totalPrice}</span>
                    <div style={{ fontSize: 12, color: "#9ca3af" }}>for {bookingPanel.days} days · all incl.</div>
                  </div>
                </div>
                <button className="btn-primary" style={{ width: "100%", fontSize: 16, padding: "14px" }}>Book This Car</button>
                <p style={{ fontSize: 12, color: "#9ca3af", textAlign: "center", marginTop: 12 }}>Free cancellation up to 48hrs before pickup</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ───────── HOW IT WORKS ───────── */}
      {page === "how-it-works" && (
        <div>
          <div style={{ background: "linear-gradient(135deg,#1e3a5f,#1a1a2e)", padding: "80px 24px", textAlign: "center" }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#60a5fa", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>Simple Process</p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 46, color: "white", marginBottom: 16 }}>How It Works</h1>
            <p style={{ fontSize: 17, color: "rgba(255,255,255,0.65)", maxWidth: 500, margin: "0 auto" }}>Get behind the wheel in 4 easy steps.</p>
          </div>
          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px" }}>
            <HowItWorksSteps />
            <div style={{ marginTop: 72 }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, marginBottom: 32 }}>Everything Included</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
                {[["🛡️","Full Insurance Options","Choose from basic to comprehensive coverage for total peace of mind."],["📍","GPS & Navigation","Every car comes equipped with GPS navigation system on request."],["🔧","24/7 Roadside Support","Our team is available round the clock if you need any assistance."],["💳","Flexible Payments","Pay via card, UPI, net banking, or EMI with zero surcharge."],["🔄","Easy Extensions","Need the car longer? Extend your rental anytime from the app."],["✈️","Airport Pickup","Pickup and drop at all major airports — no extra charge."]].map(([icon, title, desc]) => (
                  <div key={title} className="card" style={{ padding: 24 }}>
                    <div style={{ fontSize: 32, marginBottom: 14 }}>{icon}</div>
                    <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{title}</h3>
                    <p style={{ fontSize: 14, color: "#6b6b8a", lineHeight: 1.7 }}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ───────── OFFERS PAGE ───────── */}
      {page === "offers" && (
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px" }}>
          <div style={{ marginBottom: 40 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#2563eb", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>Deals & Discounts</p>
            <h1 className="section-title">Special Offers</h1>
            <p className="section-sub">Exclusive promotions and seasonal savings for every type of traveller.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 24, marginBottom: 48 }}>
            {OFFERS.map(o => (
              <div key={o.title} style={{ background: o.bg, borderRadius: 20, padding: 36, position: "relative", overflow: "hidden", minHeight: 200 }}>
                <div style={{ position: "absolute", top: -30, right: -30, width: 160, height: 160, borderRadius: "50%", background: o.accent, opacity: 0.12 }} />
                <div style={{ position: "absolute", bottom: -20, right: 40, width: 80, height: 80, borderRadius: "50%", background: o.accent, opacity: 0.08 }} />
                <div style={{ position: "relative" }}>
                  <span style={{ fontSize: 32, fontWeight: 800, color: o.accent, display: "block", marginBottom: 8, fontFamily: "'Playfair Display', serif" }}>{o.discount}</span>
                  <h3 style={{ fontSize: 22, fontWeight: 700, color: "white", marginBottom: 10 }}>{o.title}</h3>
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: 1.7, marginBottom: 20 }}>{o.desc}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(6px)", borderRadius: 8, padding: "8px 16px", border: `1px dashed ${o.accent}40` }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: o.accent, letterSpacing: "0.1em" }}>Code: {o.code}</span>
                    </div>
                    <span style={{ fontSize: 12, color: "rgba(255,255,255,0.45)" }}>{o.valid}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Referral Banner */}
          <div style={{ background: "linear-gradient(135deg,#eff6ff,#f0fdf4)", borderRadius: 20, padding: 40, display: "flex", alignItems: "center", justifyContent: "space-between", border: "1px solid #dbeafe" }}>
            <div>
              <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8, fontFamily: "'Playfair Display', serif" }}>Refer & Earn</h3>
              <p style={{ fontSize: 15, color: "#6b6b8a", maxWidth: 420 }}>Invite friends and earn ₹750 credit for every successful booking they make. No limits.</p>
            </div>
            <button className="btn-primary">Share Referral Link</button>
          </div>
        </div>
      )}

      {/* ───────── FAQ PAGE ───────── */}
      {page === "faq" && (
        <div style={{ maxWidth: 780, margin: "0 auto", padding: "60px 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#2563eb", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Help Center</p>
            <h1 className="section-title">Frequently Asked Questions</h1>
            <p className="section-sub">Everything you need to know about renting with DriveLux.</p>
          </div>
          <div style={{ background: "white", borderRadius: 20, padding: "0 32px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
            {FAQS.map(({ q, a }) => (
              <AccordionItem key={q} q={q} a={a} open={openFaq === q} toggle={() => setOpenFaq(openFaq === q ? null : q)} />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 48, padding: 36, background: "white", borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
            <p style={{ fontWeight: 600, marginBottom: 8 }}>Still have questions?</p>
            <p style={{ fontSize: 14, color: "#6b6b8a", marginBottom: 20 }}>Our support team is available 24/7 to help you.</p>
            <button className="btn-primary" onClick={() => nav("contact")}>Contact Support</button>
          </div>
        </div>
      )}

      {/* ───────── CONTACT PAGE ───────── */}
      {page === "contact" && (
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 24px" }}>
          <div style={{ marginBottom: 48 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#2563eb", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Get In Touch</p>
            <h1 className="section-title">Contact Us</h1>
            <p className="section-sub">We'd love to hear from you. Send us a message and we'll respond within 24 hours.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
            {/* Form */}
            <div style={{ background: "white", borderRadius: 20, padding: 36, boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Send a Message</h3>
              {contactSent ? (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
                  <h3 style={{ fontWeight: 700, marginBottom: 8 }}>Message Sent!</h3>
                  <p style={{ color: "#6b6b8a" }}>We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  {[["Name","text","👤 Your full name","name"],["Email","email","✉️ your@email.com","email"],["Phone","tel","📞 +91 XXXXX XXXXX","phone"]].map(([label, type, ph, key]) => (
                    <div key={key}>
                      <label style={{ fontSize: 12, fontWeight: 700, color: "#6b6b8a", textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 8 }}>{label}</label>
                      <input type={type} className="input-field" placeholder={ph} value={contactForm[key]} onChange={e => setContactForm({...contactForm, [key]: e.target.value})} />
                    </div>
                  ))}
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "#6b6b8a", textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 8 }}>Message</label>
                    <textarea className="input-field" rows={4} placeholder="How can we help you?" value={contactForm.message} onChange={e => setContactForm({...contactForm, message: e.target.value})} style={{ resize: "vertical" }} />
                  </div>
                  <button className="btn-primary" style={{ width: "100%", padding: "14px" }} onClick={() => setContactSent(true)}>Send Message →</button>
                </div>
              )}
            </div>
            {/* Office Locations */}
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Our Offices</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 32 }}>
                {OFFICES.map(o => (
                  <div key={o.city} style={{ background: "white", borderRadius: 14, padding: "20px 22px", boxShadow: "0 2px 12px rgba(0,0,0,0.05)", display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <div style={{ width: 42, height: 42, background: "#eff6ff", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>📍</div>
                    <div>
                      <h4 style={{ fontWeight: 700, marginBottom: 4 }}>{o.city}</h4>
                      <p style={{ fontSize: 13, color: "#6b6b8a", marginBottom: 4 }}>{o.address}</p>
                      <p style={{ fontSize: 13, color: "#2563eb", fontWeight: 600 }}>{o.phone}</p>
                    </div>
                  </div>
                ))}
              </div>
              {/* Map placeholder */}
              <div style={{ background: "#e8edf5", borderRadius: 16, height: 220, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 10, border: "1px solid #dde3ee" }}>
                <span style={{ fontSize: 40 }}>🗺️</span>
                <p style={{ fontSize: 14, color: "#6b6b8a", fontWeight: 500 }}>Interactive Map</p>
                <p style={{ fontSize: 12, color: "#9ca3af" }}>View all our locations</p>
              </div>
              <div style={{ marginTop: 24, padding: 20, background: "#eff6ff", borderRadius: 14, border: "1px solid #dbeafe" }}>
                <p style={{ fontSize: 13, fontWeight: 700, color: "#1d4ed8", marginBottom: 4 }}>📞 24/7 Support Hotline</p>
                <p style={{ fontSize: 18, fontWeight: 700, color: "#1a1a2e" }}>1800-DRIVELUX</p>
                <p style={{ fontSize: 12, color: "#6b6b8a", marginTop: 4 }}>Toll free · Available round the clock</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer style={{ background: "#0f172a", color: "rgba(255,255,255,0.7)", padding: "60px 24px 30px", marginTop: 80 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 34, height: 34, background: "linear-gradient(135deg,#2563eb,#1d4ed8)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 18 }}>🚗</div>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: "white" }}>DriveLux</span>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.8, maxWidth: 280 }}>Premium car rental services across India. We bring you the finest vehicles for every journey.</p>
            </div>
            {[["Company",["About Us","Careers","Press","Blog"]],["Services",["Fleet","Offers","Corporate","Airport Pickup"]],["Support",["FAQ","Contact","Help Center","Safety"]]].map(([title, links]) => (
              <div key={title}>
                <h4 style={{ color: "white", fontWeight: 700, marginBottom: 16, fontSize: 14, textTransform: "uppercase", letterSpacing: "0.06em" }}>{title}</h4>
                {links.map(l => <p key={l} style={{ fontSize: 14, marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = "white"} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.7)"}>{l}</p>)}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <p style={{ fontSize: 13 }}>© 2026 DriveLux. All rights reserved.</p>
            <p style={{ fontSize: 13 }}>Made with ❤️ in India</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function CarCard({ car, onSelect }) {
  return (
    <div className="card" onClick={() => onSelect(car)} style={{ cursor: "pointer" }}>
      <div style={{ position: "relative", height: 180, overflow: "hidden" }}>
        <img src={car.image} alt={car.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }} onMouseEnter={e => e.target.style.transform = "scale(1.05)"} onMouseLeave={e => e.target.style.transform = "scale(1)"} />
        <div style={{ position: "absolute", top: 10, left: 10, display: "flex", gap: 6 }}>
          {car.tags.slice(0, 2).map(t => <span key={t} className="tag" style={{ background: "rgba(15,23,42,0.7)", color: "white", backdropFilter: "blur(4px)", fontSize: 10 }}>{t}</span>)}
        </div>
        <div style={{ position: "absolute", top: 10, right: 10, background: "rgba(255,255,255,0.95)", borderRadius: 8, padding: "4px 10px", fontSize: 12, fontWeight: 700, color: "#f59e0b", backdropFilter: "blur(4px)" }}>★ {car.rating}</div>
      </div>
      <div style={{ padding: "18px 20px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 3 }}>{car.name}</h3>
            <span style={{ fontSize: 12, color: "#9ca3af" }}>{car.type}</span>
          </div>
          <div style={{ textAlign: "right" }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: "#2563eb" }}>₹{car.price}</span>
            <span style={{ fontSize: 12, color: "#9ca3af", display: "block" }}>/day</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, fontSize: 12, color: "#6b6b8a" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}>👥 {car.seats}</span>
          <span>·</span>
          <span>⛽ {car.fuel}</span>
          <span>·</span>
          <span>❄️ AC</span>
        </div>
        <button className="btn-primary" style={{ width: "100%", marginTop: 16, padding: "10px", fontSize: 13 }}>View Details</button>
      </div>
    </div>
  );
}

function FilterGroup({ label, options, val, onChange }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 12 }}>{label}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {options.map(o => <span key={o} className={`chip${val===o?" active":""}`} style={{ fontSize: 12 }} onClick={() => onChange(o)}>{o}</span>)}
      </div>
    </div>
  );
}

function AccordionItem({ q, a, open, toggle }) {
  return (
    <div className="accordion-item">
      <button className="accordion-header" onClick={toggle}>
        <span>{q}</span>
        <span style={{ fontSize: 20, color: "#2563eb", transform: open ? "rotate(45deg)" : "none", transition: "transform 0.25s" }}>+</span>
      </button>
      {open && <div className="accordion-body">{a}</div>}
    </div>
  );
}

function HowItWorksSteps({ dark }) {
  const textColor = dark ? "rgba(255,255,255,0.85)" : "#5c5c6a";
  const titleColor = dark ? "white" : "#1a1a2e";
  const connColor = dark ? "rgba(255,255,255,0.15)" : "#dbeafe";
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0, position: "relative" }}>
      <div style={{ position: "absolute", top: 36, left: "12.5%", right: "12.5%", height: 2, background: connColor, zIndex: 0 }} />
      {STEPS.map((s, i) => (
        <div key={s.title} style={{ textAlign: "center", padding: "0 16px", position: "relative", zIndex: 1 }}>
          <div style={{ width: 72, height: 72, borderRadius: "50%", background: dark ? "rgba(37,99,235,0.2)" : "#eff6ff", border: `2px solid ${dark ? "rgba(96,165,250,0.4)" : "#bfdbfe"}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 28 }}>
            {s.icon}
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#2563eb", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.07em" }}>Step {i+1}</div>
          <h4 style={{ fontSize: 17, fontWeight: 700, color: titleColor, marginBottom: 10 }}>{s.title}</h4>
          <p style={{ fontSize: 13, color: textColor, lineHeight: 1.7 }}>{s.desc}</p>
        </div>
      ))}
    </div>
  );
}  