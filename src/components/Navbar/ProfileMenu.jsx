import { useState } from "react";
import { Link } from "react-router-dom";
import {
    FiUser,
    FiChevronDown,
    FiSettings,
    FiShoppingBag,
    FiLogOut
} from "react-icons/fi";

import "./ProfileMenu.css";

function ProfileMenu({ user, onLogout }) {

    const [open, setOpen] = useState(false);

    const username = user
        ? user.email.split("@")[0]
        : "Guest";

    return (

        <div className="profile-wrapper">

            <button
                className="profile-button"
                onClick={() => setOpen(!open)}
                type="button"
            >

                <div className="profile-avatar">

                    <FiUser />

                </div>

                <div className="profile-info">

                    <small>Hello</small>

                    <span>{username}</span>

                </div>

                <FiChevronDown className="profile-arrow"/>

            </button>

            {open && (

                <div className="profile-dropdown">

                    {user ? (

                        <>

                            <div className="profile-header">

                                <div className="profile-big-avatar">

                                    <FiUser />

                                </div>

                                <div>

                                    <h4>{username}</h4>

                                    <p>{user.email}</p>

                                </div>

                            </div>

                            <Link
                                to="/orders"
                                className="profile-link"
                            >

                                <FiShoppingBag />

                                My Orders

                            </Link>

                            <Link
                                to="/profile"
                                className="profile-link"
                            >

                                <FiSettings />

                                My Profile

                            </Link>

                            <button
                                className="logout-btn"
                                onClick={onLogout}
                            >

                                <FiLogOut />

                                Logout

                            </button>

                        </>

                    ) : (

                        <>

                            <Link
                                to="/login"
                                className="profile-link"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="profile-link"
                            >
                                Register
                            </Link>

                        </>

                    )}

                </div>

            )}

        </div>

    );

}

export default ProfileMenu;