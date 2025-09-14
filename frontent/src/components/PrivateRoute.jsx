// src/components/routes/PrivateRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

// A simple function to check for the auth token
const isAuthenticated = () => {
    return localStorage.getItem('authToken') !== null;
};

const PrivateRoute = () => {
    const auth = isAuthenticated();

    // If authorized, return an outlet that will render child elements
    // If not, return element that will navigate to login page
    return auth ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;