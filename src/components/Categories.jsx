import "../styles/Categories.css";

const categories = [
  { emoji: "🍎", name: "Fruits" },
  { emoji: "🥦", name: "Vegetables" },
  { emoji: "🥛", name: "Dairy" },
  { emoji: "🍚", name: "Grocery" },
  { emoji: "🥤", name: "Beverages" },
  { emoji: "🍪", name: "Snacks" },
  { emoji: "🥩", name: "Meat" },
  { emoji: "🧴", name: "Personal Care" },
];

function Categories() {
  return (
    <section className="categories">
      <h2>Shop by Category</h2>

      <div className="category-grid">
        {categories.map((item, index) => (
          <div className="category-card" key={index}>
            <span className="emoji">{item.emoji}</span>
            <p>{item.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;