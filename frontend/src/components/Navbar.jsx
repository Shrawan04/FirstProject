import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("isAuthenticated"); // Remove authentication flag
        navigate("/loginpage"); // Redirect to login page
    };

    return (
        <div>
            <nav>
                <Link to="/loginpage"><li>Loginpage</li></Link>
                <Link to="/classgroups"><li>ClassGroups</li></Link>
                <button onClick={handleLogout}>Logout</button>
            </nav>
        </div>
    );
}

export default Navbar;
