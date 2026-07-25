import { Link } from "react-router-dom";

import {
    FiX,
    FiHome,
    FiShoppingBag,
    FiHeart,
    FiUser,
    FiLogOut,
    FiMapPin
} from "react-icons/fi";

import "./MobileMenu.css";

function MobileMenu({

    isOpen,

    onClose,

    user,

    totalItems,

    onLogout

}) {

    return (

        <div
            className={`mobile-overlay ${
                isOpen ? "show" : ""
            }`}
        >

            <aside
                className={`mobile-drawer ${
                    isOpen ? "open" : ""
                }`}
            >

                <div className="mobile-top">

                    <h2>

                        LocalKart AI

                    </h2>

                    <button

                        type="button"

                        onClick={onClose}

                    >

                        <FiX />

                    </button>

                </div>

                <div className="mobile-location">

                    <FiMapPin />

                    <span>

                        Delivering to Gaya, Bihar

                    </span>

                </div>

                <nav className="mobile-links">
                <Link

                        to="/"

                        onClick={onClose}

                    >

                        <FiHome />

                        <span>

                            Home

                        </span>

                    </Link>

                    <Link

                        to="/products"

                        onClick={onClose}

                    >

                        <FiShoppingBag />

                        <span>

                            Products

                        </span>

                    </Link>

                    <Link

                        to="/wishlist"

                        onClick={onClose}

                    >

                        <FiHeart />

                        <span>

                            Wishlist

                        </span>

                    </Link>

                    <Link

                        to="/cart"

                        onClick={onClose}

                    >

                        <FiShoppingBag />

                        <span>

                            Cart ({totalItems})

                        </span>

                    </Link>
                    {user ? (

                        <>

                            <Link

                                to="/profile"

                                onClick={onClose}

                            >

                                <FiUser />

                                <span>

                                    My Profile

                                </span>

                            </Link>

                            <Link

                                to="/orders"

                                onClick={onClose}

                            >

                                <FiShoppingBag />

                                <span>

                                    My Orders

                                </span>

                            </Link>

                            <button

                                className="mobile-logout"

                                type="button"

                                onClick={() => {

                                    onLogout();

                                    onClose();

                                }}

                            >

                                <FiLogOut />

                                <span>

                                    Logout

                                </span>

                            </button>

                        </>

                    ) : (
                        <>

                            <Link

                                to="/login"

                                onClick={onClose}

                            >

                                <FiUser />

                                <span>

                                    Login

                                </span>

                            </Link>

                            <Link

                                to="/register"

                                onClick={onClose}

                            >

                                <FiUser />

                                <span>

                                    Register

                                </span>

                            </Link>

                        </>

                    )}
                    </nav>

                <div className="mobile-footer">

                    <div className="mobile-footer-card">

                        <h3>🤖 LocalKart AI</h3>

                        <p>

                            Smart shopping powered by AI.
                            Discover nearby shops, best deals
                            and faster delivery.

                        </p>

                    </div>

                </div>

            </aside>

        </div>
        );

}
export default MobileMenu;