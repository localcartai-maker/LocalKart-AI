import { Link } from "react-router-dom";
import { FiShoppingBag } from "react-icons/fi";
import "./Logo.css";

function Logo() {
    return (
        <Link to="/" className="navbar-logo">

            <div className="logo-icon">
                <FiShoppingBag />
            </div>

            <div className="logo-text">

                <h2>LocalKart</h2>

                <span>AI Powered Shopping</span>

            </div>

        </Link>
    );
}

export default Logo;