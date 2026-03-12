import React from 'react';
import { Navigate } from 'react-router-dom';

// ProtectedRoute component that checks if the user is authenticated
function ProtectedRoute({ children }) {
    const isAuthenticated = localStorage.getItem("isAuthenticated") === "true"; // Retrieve from localStorage

    // If the user is authenticated, return the children (protected route component)
    return isAuthenticated ? children : <Navigate to="/loginpage" />; // Redirect to login if not authenticated
}


export default ProtectedRoute;
