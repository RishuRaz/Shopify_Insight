// src/components/routes/PublicRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const isAuthenticated = () => {
    return localStorage.getItem('authToken') !== null;
};

const PublicRoute = () => {
    const auth = isAuthenticated();

    // If authorized, redirect to the dashboard
    // If not, render the public page
    return auth ? <Navigate to="/dashboard" /> : <Outlet />;
};

export default PublicRoute;