
import React from 'react';
import Sidebar from '../../components/Sidebar';
import { UserRole } from '../../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Pending', count: 5 },
  { name: 'In Review', count: 12 },
  { name: 'Accepted', count: 8 },
  { name: 'Published', count: 25 },
];

const AdminDashboard: React.FC = () => {
    return (
        <div className="flex gap-8">
            <Sidebar role={UserRole.ADMIN} />
            <div className="flex-1 animate-fade-in">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>
                
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-lg shadow-md"><h3 className="text-gray-600">Total Users</h3><p className="text-3xl font-bold text-primary">150</p></div>
                    <div className="bg-white p-6 rounded-lg shadow-md"><h3 className="text-gray-600">Total Submissions</h3><p className="text-3xl font-bold text-secondary">50</p></div>
                    <div className="bg-white p-6 rounded-lg shadow-md"><h3 className="text-gray-600">Pending Assignment</h3><p className="text-3xl font-bold text-warning">5</p></div>
                    <div className="bg-white p-6 rounded-lg shadow-md"><h3 className="text-gray-600">Revenue (Month)</h3><p className="text-3xl font-bold text-success">$1,200</p></div>
                </div>

                {/* Chart */}
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4">Paper Status Overview</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="count" fill="#1E40AF" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
