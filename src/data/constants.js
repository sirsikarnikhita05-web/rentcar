// src/constants.js

export const CARS = [
  {
    id: 1,
    name: "BMW 5 Series",
    type: "Sedan",
    price: 89,
    seats: 5,
    fuel: "Petrol",
    transmission: "Automatic",
    ac: true,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80",
    tags: ["Premium", "Popular"],
  },
  {
    id: 2,
    name: "Mercedes GLE",
    type: "SUV",
    price: 120,
    seats: 7,
    fuel: "Diesel",
    transmission: "Automatic",
    ac: true,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&q=80",
    tags: ["Luxury"],
  },
  {
    id: 3,
    name: "Audi A4",
    type: "Sedan",
    price: 79,
    seats: 5,
    fuel: "Petrol",
    transmission: "Automatic",
    ac: true,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80",
    tags: ["Business"],
  },
  {
    id: 4,
    name: "Tesla Model 3",
    type: "Electric",
    price: 95,
    seats: 5,
    fuel: "Electric",
    transmission: "Automatic",
    ac: true,
    rating: 5.0,
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80",
    tags: ["Eco", "Popular"],
  },
  {
    id: 5,
    name: "Range Rover Sport",
    type: "SUV",
    price: 145,
    seats: 5,
    fuel: "Diesel",
    transmission: "Automatic",
    ac: true,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&q=80",
    tags: ["Luxury", "4WD"],
  },
  {
    id: 6,
    name: "Porsche Cayenne",
    type: "SUV",
    price: 160,
    seats: 5,
    fuel: "Petrol",
    transmission: "Automatic",
    ac: true,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
    tags: ["Premium"],
  },
  {
    id: 7,
    name: "Toyota Camry",
    type: "Sedan",
    price: 55,
    seats: 5,
    fuel: "Hybrid",
    transmission: "Automatic",
    ac: true,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&q=80",
    tags: ["Eco", "Value"],
  },
  {
    id: 8,
    name: "Jeep Wrangler",
    type: "SUV",
    price: 85,
    seats: 4,
    fuel: "Petrol",
    transmission: "Manual",
    ac: true,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&q=80",
    tags: ["Adventure", "4WD"],
  },
];

export const FAQS = [
  {
    q: "What documents do I need to rent a car?",
    a: "You'll need a valid driver's license, a government-issued ID (passport or national ID), and a credit or debit card in your name. International renters may also need an International Driving Permit.",
  },
  {
    q: "Is there a minimum age requirement?",
    a: "The minimum age to rent a car is 21 years. Drivers between 21–25 may be subject to a young driver surcharge. Premium vehicles require drivers to be at least 25 years old.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Free cancellation up to 48 hours before your pickup time. Cancellations within 48 hours are subject to a 20% fee. No-shows are charged the full rental amount.",
  },
  {
    q: "Is fuel included in the price?",
    a: "Our cars are provided with a full tank of fuel. You're expected to return the vehicle with a full tank. Alternatively, you can opt for our prepaid fuel option at the time of booking.",
  },
  {
    q: "Does the rental include insurance?",
    a: "Basic third-party liability insurance is included in all rentals. We offer optional Collision Damage Waiver (CDW) and Super CDW packages for comprehensive coverage.",
  },
  {
    q: "Can I add an additional driver?",
    a: "Yes, additional drivers can be added at the counter for ₹500/day per driver. All additional drivers must meet the same age and license requirements as the primary driver.",
  },
  {
    q: "What happens if I return the car late?",
    a: "A grace period of 1 hour is provided. After that, an additional half-day charge applies. Returns more than 3 hours late incur a full extra day charge.",
  },
];

export const OFFERS = [
  {
    title: "Weekend Warrior",
    discount: "25% OFF",
    desc: "Book any SUV for weekends and save big. Perfect for getaways.",
    code: "WKND25",
    bg: "#0f172a",
    accent: "#f97316",
    valid: "Valid till May 31",
  },
  {
    title: "Early Bird Special",
    discount: "20% OFF",
    desc: "Book 7+ days in advance and get 20% off any vehicle class.",
    code: "EARLY20",
    bg: "#1e3a5f",
    accent: "#38bdf8",
    valid: "Valid till June 15",
  },
  {
    title: "Electric Experience",
    discount: "₹500 OFF",
    desc: "Try our EV fleet. Get ₹500 off your first electric car rental.",
    code: "GOGREEN",
    bg: "#14532d",
    accent: "#4ade80",
    valid: "Ongoing offer",
  },
  {
    title: "Corporate Rate",
    discount: "30% OFF",
    desc: "Register your business for exclusive monthly rates and billing.",
    code: "CORP30",
    bg: "#3b0764",
    accent: "#e879f9",
    valid: "For verified businesses",
  },
];

export const STEPS = [
  {
    icon: "🔍",
    title: "Search",
    desc: "Enter your location, dates, and preferred car type to see available vehicles.",
  },
  {
    icon: "📋",
    title: "Book",
    desc: "Choose your car, add extras, and confirm your booking in under 2 minutes.",
  },
  {
    icon: "🚗",
    title: "Pick Up",
    desc: "Show your booking confirmation at the counter and drive away.",
  },
  {
    icon: "🏁",
    title: "Drive",
    desc: "Enjoy your journey. Return the car on time and we'll handle the rest.",
  },
];

export const OFFICES = [
  {
    city: "Bangalore",
    address: "No. 12, MG Road, Bangalore – 560001",
    phone: "+91 80 4567 8900",
  },
  {
    city: "Mumbai",
    address: "Level 4, BKC Square, Bandra East – 400051",
    phone: "+91 22 6789 0123",
  },
  {
    city: "Delhi",
    address: "Plot 7, Connaught Place, New Delhi – 110001",
    phone: "+91 11 2345 6789",
  },
];