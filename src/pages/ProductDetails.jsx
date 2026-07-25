import Navbar from "../components/Navbar/Navbar";
import "../styles/ProductDetails.css";
import { useParams } from "react-router-dom";
import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import products from "../data/products";

function ProductDetails() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useContext(CartContext);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <>
      <Navbar />

      <div className="product-details">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-info">
          <h1>{product.name}</h1>

          <p className="price">
            ₹{product.price} / {product.unit}
          </p>

          <p className="rating">
            ⭐⭐⭐⭐⭐ ({product.rating})
          </p>

          <p>{product.description}</p>

          <h3>Available Stock : {product.stock} {product.unit}</h3>

          <div className="quantity-box">
            <button
              className="qty-btn"
              onClick={() =>
                quantity > 1 && setQuantity(quantity - 1)
              }
            >
              -
            </button>

            <span className="qty-number">{quantity}</span>

            <button
              className="qty-btn"
              onClick={() => setQuantity(quantity + 1)}
            >
              +
            </button>
          </div>

          <button
            className="cart-btn"
            onClick={() =>
              addToCart({
                ...product,
                price: `₹${product.price} / ${product.unit}`,
                quantity,
              })
            }
          >
            🛒 Add to Cart
          </button>

          <button className="buy-btn">
            ⚡ Buy Now
          </button>
        </div>
      </div>
    </>
  );
}

export default ProductDetails;