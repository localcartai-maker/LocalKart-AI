import Navbar from "../components/Navbar/Navbar";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/Cart.css";
import { Link } from "react-router-dom";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useContext(CartContext);

  const total = cart.reduce((sum, item) => {
    const price = parseInt(item.price.match(/\d+/)?.[0] || "0", 10);
    return sum + price * item.quantity;
  }, 0);

  return (
    <>
      <Navbar />

      <div className="cart-container">
        <h1 className="cart-title">🛒 My Cart</h1>

        {cart.length === 0 ? (
          <h2 className="empty-cart">🛒 Your cart is empty</h2>
        ) : (
          <>
            {cart.map((item, index) => (
              <div className="cart-item" key={index}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-image"
                />

                <div className="cart-details">
                  <h3>{item.name}</h3>

                  <p>{item.price}</p>

                  <div className="quantity-controls">
                    <button onClick={() => decreaseQuantity(index)}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQuantity(index)}>
                      +
                    </button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(index)}
                  >
                    🗑 Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="cart-total">
              <h2>Total: ₹{total}</h2>

              <Link to="/checkout">
                <button className="checkout-btn">
                  Proceed to Checkout
                </button>
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default Cart;