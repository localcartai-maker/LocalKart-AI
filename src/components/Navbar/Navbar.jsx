import "./Navbar.css";

import { useContext, useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../../firebase/firebase";
import { CartContext } from "../../context/CartContext";

import {
    FiHome,
    FiShoppingBag,
    FiMapPin,
    FiMenu
} from "react-icons/fi";

import Logo from "./Logo";
import SearchBar from "./SearchBar";
import CartButton from "./CartButton";
import ProfileMenu from "./ProfileMenu";
import MobileMenu from "./MobileMenu";

function Navbar() {

    const navigate = useNavigate();

    const { cart } = useContext(CartContext);

    const [user, setUser] = useState(null);

    const [mobileOpen, setMobileOpen] = useState(false);

    const [location] = useState("Gaya, Bihar");
    useEffect(() => {

        const unsubscribe = onAuthStateChanged(

            auth,

            (currentUser) => {

                setUser(currentUser);

            }

        );

        return unsubscribe;

    }, []);
    const handleLogout = async () => {

        try {

            await signOut(auth);

            navigate("/login");

        } catch (error) {

            alert(error.message);

        }

    };
    const totalItems = cart.reduce(

        (total, item) => total + item.quantity,

        0

    );
    return (

        <>

            <header className="navbar">

                <div className="navbar-left">

                    <Logo />

                    <div className="location-box">

                        <FiMapPin className="location-icon" />

                        <div className="location-text">

                            <small>Deliver to</small>

                            <span>{location}</span>

                        </div>

                    </div>

                </div>
                <div className="navbar-center">

                    <SearchBar />

                </div>

                <div className="navbar-right">
                
                <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? "nav-item active" : "nav-item"
                        }
                        end
                    >

                        <FiHome />

                        <span>Home</span>

                    </NavLink>

                    <NavLink
                        to="/products"
                        className={({ isActive }) =>
                            isActive ? "nav-item active" : "nav-item"
                        }
                    >

                        <FiShoppingBag />

                        <span>Products</span>

                    </NavLink>
                    <CartButton
                        totalItems={totalItems}
                    />

                    <ProfileMenu
                        user={user}
                        onLogout={handleLogout}
                    />

                    <button
                        type="button"
                        className="menu-button"
                        onClick={() => setMobileOpen(true)}
                        aria-label="Open Menu"
                    >

                        <FiMenu />

                    </button>
                    </div>

            </header>

            <MobileMenu
                isOpen={mobileOpen}
                onClose={() => setMobileOpen(false)}
                user={user}
                totalItems={totalItems}
                onLogout={handleLogout}
            />
            </>

    );

}
export default Navbar;