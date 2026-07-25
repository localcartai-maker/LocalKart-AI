import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import "../styles/OrderSuccess.css";

const OrderSuccess = () => {
  return (
    <>
      <Navbar />

      <div className="success-container">
        <h1>🎉 Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with <strong>LocalKart AI</strong>.
        </p>

        <p>Your order has been received and will be delivered soon.</p>

        <Link to="/products">
          <button className="continue-btn">
            Continue Shopping
          </button>
        </Link>
      </div>
    </>
  );
};

export default OrderSuccess;