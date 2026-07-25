import React, { useContext } from "react";
import Navbar from "../components/Navbar/Navbar";
import { CartContext } from "../context/CartContext";
import "../styles/Checkout.css";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => {
    const price = Number(item.price.replace(/[^\d]/g, ""));
    return sum + price * item.quantity;
  }, 0);

  return (
    <>
      <Navbar />

      <div className="checkout-container">
        <h1>Checkout</h1>

        <div className="checkout-form">
          <input type="text" placeholder="Full Name" />
          <input type="text" placeholder="Mobile Number" />
          <textarea placeholder="Full Address"></textarea>
          <input type="text" placeholder="City" />
          <input type="text" placeholder="PIN Code" />

          <select>
            <option>Cash on Delivery</option>
            <option>UPI</option>
            <option>Credit / Debit Card</option>
          </select>
        </div>

        <div className="order-summary">
          <h2>Order Summary</h2>

          {cart.map((item, index) => (
            <p key={index}>
              {item.name} × {item.quantity}
            </p>
          ))}

          <h3>Total: ₹{total}</h3>

        
        </div>
      </div><button
  className="place-order-btn"
  onClick={() => navigate("/order-success")}
>
  Place Order
</button>
    </>
  );
};

export default Checkout;