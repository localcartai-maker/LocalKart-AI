import "../styles/Deals.css";
import ProductCard from "./ProductCard";

const deals = [
  {
    id: 1,
    name: "Fresh Apple",
    price: "₹120/kg",
    rating: "4.8",
    image: "🍎",
  },
  {
    id: 2,
    name: "Fresh Mango",
    price: "₹80/kg",
    rating: "4.9",
    image: "🥭",
  },
  {
    id: 3,
    name: "Milk",
    price: "₹65/L",
    rating: "4.7",
    image: "🥛",
  },
  {
    id: 4,
    name: "Banana",
    price: "₹50/dozen",
    rating: "4.6",
    image: "🍌",
  },
];

function Deals() {
  return (
    <section className="deals">
      <h2>🔥 Today's Deals</h2>

      <div className="deals-grid">
        {deals.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default Deals;