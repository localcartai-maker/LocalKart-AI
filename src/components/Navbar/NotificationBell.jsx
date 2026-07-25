import { useState } from "react";
import { FiBell } from "react-icons/fi";
import "./NotificationBell.css";

function NotificationBell({ count = 0 }) {

    const [open, setOpen] = useState(false);

    return (

        <div className="notification-wrapper">

            <button
                className="notification-btn"
                onClick={() => setOpen(!open)}
                type="button"
            >

                <FiBell />

                {count > 0 && (

                    <span className="notification-badge">

                        {count}

                    </span>

                )}

            </button>

            {open && (

                <div className="notification-dropdown">

                    <h4>Notifications</h4>

                    <div className="notification-item">

                        🎉 Welcome to LocalKart AI

                    </div>

                    <div className="notification-item">

                        🛒 Your offers will appear here

                    </div>

                    <div className="notification-item">

                        🤖 AI recommendations coming soon

                    </div>

                </div>

            )}

        </div>

    );

}

export default NotificationBell;