import "../styles/Stats.css";

function Stats() {
  return (
    <section className="stats">
      <div className="stat-card">
        <h2>10K+</h2>
        <p>Happy Customers</p>
      </div>

      <div className="stat-card">
        <h2>500+</h2>
        <p>Local Stores</p>
      </div>

      <div className="stat-card">
        <h2>30 Min</h2>
        <p>Average Delivery</p>
      </div>

      <div className="stat-card">
        <h2>24×7</h2>
        <p>Customer Support</p>
      </div>
    </section>
  );
}

export default Stats;