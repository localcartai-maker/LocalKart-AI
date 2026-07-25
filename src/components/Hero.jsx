import "../styles/Hero.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const slides = [
  {
    title: "Fresh Groceries Delivered in Minutes",
    subtitle:
      "Order fruits, vegetables, dairy and daily essentials from nearby local stores.",
    button: "Shop Now",
    emoji: "🥦",
    color: "#2563eb",
  },
  {
    title: "Mango Festival 30% OFF",
    subtitle:
      "Fresh handpicked mangoes directly from local farmers.",
    button: "Buy Mangoes",
    emoji: "🥭",
    color: "#f59e0b",
  },
  {
    title: "Free Delivery Above ₹299",
    subtitle:
      "Save delivery charges and support your nearby shops.",
    button: "Start Shopping",
    emoji: "🛒",
    color: "#10b981",
  },
];

export default function Hero() {

  const [current, setCurrent] = useState(0);

  useEffect(() => {

    const timer = setInterval(() => {

      setCurrent((prev) => (prev + 1) % slides.length);

    }, 4000);

    return () => clearInterval(timer);

  }, []);

  const slide = slides[current];
  return (
    <section
      className="hero"
      style={{ background: slide.color }}
    >
      <div className="hero-content">

        <span className="hero-badge">
          🚀 LocalKart AI
        </span>

        <h1>{slide.title}</h1>

        <p>{slide.subtitle}</p>

        <div className="hero-buttons">

          <Link to="/products">
            <button className="shop-btn">
              🛒 {slide.button}
            </button>
          </Link>

          <button className="ai-btn">
            🤖 AI Recommendation
          </button>

        </div>

        <div className="hero-stats">

          <div className="stat-box">
            <h2>10K+</h2>
            <span>Customers</span>
          </div>

          <div className="stat-box">
            <h2>500+</h2>
            <span>Local Shops</span>
          </div>

          <div className="stat-box">
            <h2>50K+</h2>
            <span>Orders</span>
          </div>

        </div>

      </div>

      <div className="hero-image">

        <div className="emoji-card">

          <span className="hero-emoji">
            {slide.emoji}
          </span>

        </div>

      </div>
      <div className="hero-dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={
              current === index
                ? "dot active-dot"
                : "dot"
            }
            onClick={() => setCurrent(index)}
          ></span>
        ))}
      </div>
    </section>
  );
}