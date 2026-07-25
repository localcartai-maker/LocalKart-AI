import { Link } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import "./CartButton.css";

function CartButton({ totalItems }) {
    return (
        <Link to="/cart" className="cart-btn">

            <div className="cart-icon-box">

                <FiShoppingCart />

                {totalItems > 0 && (
                    <span className="cart-badge">
                        {totalItems}
                    </span>
                )}

            </div>

            <span className="cart-text">
                Cart
            </span>

        </Link>
    );
}

export default CartButton;