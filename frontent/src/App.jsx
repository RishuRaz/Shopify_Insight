// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import your route components
import PrivateRoute from './components/PrivateRoute';
import PublicRoute from './components/PublicRoute';

// Import your page components
import LoginPage from './components/LoginPage';
import DashboardPage from './components/Dashboard';
import SignUpPage from './components/SignupPage';

function App() {
    return (
        <Router>
            <Routes>
                {/* --- Public Routes --- */}
                {/* These routes are only accessible if the user is NOT logged in */}
                <Route path='/' element={<PublicRoute />}>
                    <Route path="/" element={<LoginPage/>} />
                    <Route path='/login' element={<LoginPage />} />
                    <Route path="/signup" element={<SignUpPage/>} />
                </Route>

                {/* --- Private Routes --- */}
                {/* These routes are only accessible if the user IS logged in */}
                <Route path='/' element={<PrivateRoute />}>
                    <Route path='/dashboard' element={<DashboardPage />} />
                </Route>

                {/* --- Redirect Logic --- */}
                {/* Redirect root path to login by default */}
                <Route path='/' element={<Navigate to="/login" />} />

                {/* Optional: A 404 Not Found Page */}
                <Route path='*' element={<div><h2>404 Page Not Found</h2></div>} />
            </Routes>
        </Router>
    );
}

export default App;