import Navbar from "../components/Navbar/Navbar";
import "../styles/Products.css";
import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import products from "../data/products";

function Products() {
  const [search, setSearch] = useState("");
  const { addToCart } = useContext(CartContext);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="products-container">
        <h1>Our Products</h1>

        <input
          type="text"
          className="search-box"
          placeholder="🔍 Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <Link to={`/product/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />
              </Link>

              <h3>{product.name}</h3>

              <p>
                ₹{product.price} / {product.unit}
              </p>

              <button
                onClick={() =>
                  addToCart({
                    ...product,
                    price: `₹${product.price} / ${product.unit}`,
                    quantity: 1,
                  })
                }
              >
                🛒 Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Products;