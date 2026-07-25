import "../styles/ProductCard.css";

function ProductCard({ product }) {
  return (
    <div className="deal-card">

      <span className="deal-badge">
        20% OFF
      </span>

      <button className="deal-heart">
        🤍
      </button>

      <div className="deal-image-box">
        <div className="deal-image">
          {product.image}
        </div>
      </div>

      <div className="deal-content">

        <h3 className="deal-title">
          {product.name}
        </h3>

        <div className="deal-price-row">

          <span className="deal-price">
            {product.price}
          </span>

          <span className="deal-old-price">
            ₹150
          </span>

        </div>
        <div className="deal-info">

          <span className="deal-rating">
            ⭐ {product.rating}
          </span>

          <span className="deal-delivery">
            🚚 10 min
          </span>

        </div>

        <button className="deal-cart-btn">
          🛒 Add to Cart
        </button>

      </div>

    </div>
  );
}

export default ProductCard;