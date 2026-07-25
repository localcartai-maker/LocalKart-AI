import apple from "../assets/images/apple.jpg";
import mango from "../assets/images/mango.jpg";
import banana from "../assets/images/banana.jpg";
import milk from "../assets/images/milk.jpg";

const products = [
  {
    id: 1,
    name: "Fresh Apple",
    category: "Fruits",
    price: 120,
    unit: "kg",
    image: apple,
    stock: 50,
    rating: 4.8,
    description:
      "Premium quality fresh apples directly from trusted local farmers. Fresh, juicy and rich in nutrients.",
  },
  {
    id: 2,
    name: "Fresh Mango",
    category: "Fruits",
    price: 80,
    unit: "kg",
    image: mango,
    stock: 35,
    rating: 4.7,
    description:
      "Sweet and delicious mangoes sourced from the best farms.",
  },
  {
    id: 3,
    name: "Fresh Banana",
    category: "Fruits",
    price: 50,
    unit: "dozen",
    image: banana,
    stock: 100,
    rating: 4.6,
    description:
      "Healthy bananas full of energy and nutrients.",
  },
  {
    id: 4,
    name: "Fresh Milk",
    category: "Dairy",
    price: 65,
    unit: "litre",
    image: milk,
    stock: 80,
    rating: 4.9,
    description:
      "Pure fresh milk delivered directly from nearby dairy farms.",
  },
];

export default products;