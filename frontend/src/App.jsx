import React from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Classgroups from "./pages/ClassGroups";
import Loginpage from "./pages/Loginpage";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./pages/ProtectedRoute"; // Import the ProtectedRoute component

function App() {
    return (
        <Router>
            <Navbar />
            <Routes>
                {/* Public route for login */}
                <Route path="/loginpage" element={<Loginpage />} />

                {/* Protected route for class groups */}
                <Route
                    path="/classgroups"
                    element={
                        <ProtectedRoute>
                            <Classgroups />
                        </ProtectedRoute>
                    }
                />

                {/* Redirect to login if no route matches */}
                <Route path="*" element={<Navigate to="/loginpage" />} />
            </Routes>
        </Router>
    );
}

export default App;
