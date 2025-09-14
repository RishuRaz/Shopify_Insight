import React, { useState, useEffect } from 'react';
import axios from 'axios';

const getAuthHeaders = () => ({ headers: { Authorization: `Bearer ${localStorage.getItem('authToken')}` } });
const apiUrl = import.meta.env.VITE_API_URL;
const TopCustomersList = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTopCustomers = async () => {
            try {
                const response = await axios.post(`${apiUrl}/api/customers/top-customers`, getAuthHeaders());
                console.log("response is " ,response)
                setCustomers(response?.data?.data);
            } catch (error) {
                console.error('Failed to fetch top customers:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchTopCustomers();
    }, []);

    return (
        <div className="bg-white p-6 rounded-lg shadow h-full">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Top 5 Customers by Spend</h2>
            {loading ? (
                <p className="text-sm text-gray-500">Loading customers...</p>
            ) : (
                <ul className="divide-y divide-gray-200">
                    {customers.map((customer) => (
                        <li key={customer.id} className="py-3 flex justify-between items-center">
                            <p className="text-sm font-medium text-gray-900 truncate">
                                {customer.firstName || 'Guest'} {customer.lastName || ''}
                            </p>
                            <p className="text-sm font-semibold text-gray-700">
                                ${parseFloat(customer.totalExpenditure).toLocaleString()}
                            </p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default TopCustomersList;