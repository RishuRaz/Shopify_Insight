import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const apiUrl = import.meta.env.VITE_API_URL;
const getAuthHeaders = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem('authToken')}` }
});

const OrdersChart = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.post(`${apiUrl}/api/customers/orderlist`, getAuthHeaders());
        // console.log(response);
        setOrders(response?.data?.data);
      } catch (error) {
        console.error("Error fetching orders:", error.response?.data || error.message);
      }
    };

    fetchOrders();
  }, []);

  // Format data for recharts
  const chartData = orders.map(order => ({
    date: new Date(order.createdAt).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    }),
    TotalPrice: parseFloat(order.totalPrice || 0),
  }));

  return (
    <div className="bg-white p-6 rounded-lg shadow h-full">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Orders</h2>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis dataKey="date" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="TotalPrice"
            stroke="#4f46e5"
            strokeWidth={2}
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>

      
    </div>
  );
};

export default OrdersChart;
