import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MetricCard from './MetricCard';
import OrdersChart from './OrderChart';
import TopCustomersList from './TopCustomerList';
const apiUrl = import.meta.env.VITE_API_URL;

const getAuthHeaders = () => ({ headers: { Authorization: `Bearer ${localStorage.getItem('authToken')}` } });

const DashboardPage = () => {
    const [totals, setTotals] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchTotals = async () => {
            try {
                const response = await axios.post(`${apiUrl}/api/customers/sync-customers`, getAuthHeaders());
                
                const fetchData = await axios.post(`${apiUrl}/api/customers/fetch-customers`, getAuthHeaders());
                setTotals(fetchData?.data?.data);
            } catch (err) {
                setError('Could not fetch dashboard metrics.');
            } finally {
                setLoading(false);
            }
        };

        fetchTotals();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        window.location.reload(); // Optional: refresh page or redirect to login
    };

    if (loading) return <div className="p-8">Loading dashboard...</div>;
    if (error) return <div className="p-8 text-red-600">{error}</div>;

    return (
        <main className="bg-gray-100 min-h-screen p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">Store Performance</h1>
                    <button
                        onClick={handleLogout}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                    >
                        Logout
                    </button>
                </div>

                {/* Metric Cards Grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    <MetricCard title="Total Revenue" value={`$${(totals?.totalRevenue || 0).toLocaleString()}`} />
                    <MetricCard title="Total Customers" value={(totals?.totalCustomers || 0).toLocaleString()} />
                    <MetricCard title="Total Orders" value={(totals?.totalOrders || 0).toLocaleString()} />
                </div>

                {/* Insights Grid */}
                <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        <OrdersChart />
                    </div>
                    <div className="lg:col-span-1">
                        <TopCustomersList />
                    </div>
                </div>
            </div>
        </main>
    );
};

export default DashboardPage;
