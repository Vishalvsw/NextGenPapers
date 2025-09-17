
import React from 'react';
import Sidebar from '../../components/Sidebar';
import { UserRole } from '../../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const submissionData = [
  { name: 'Jan', submissions: 30 },
  { name: 'Feb', submissions: 45 },
  { name: 'Mar', submissions: 60 },
  { name: 'Apr', submissions: 50 },
  { name: 'May', submissions: 70 },
  { name: 'Jun', submissions: 85 },
];

const revenueData = [
  { name: 'Jan', revenue: 4500 },
  { name: 'Feb', revenue: 6750 },
  { name: 'Mar', revenue: 9000 },
  { name: 'Apr', revenue: 7500 },
  { name: 'May', revenue: 10500 },
  { name: 'Jun', revenue: 12750 },
];

const Reports: React.FC = () => {
    return (
        <div className="flex gap-8">
            <Sidebar role={UserRole.ADMIN} />
            <div className="flex-1 animate-fade-in space-y-8">
                <h1 className="text-3xl font-bold text-gray-800">Reports & Analytics</h1>
                
                {/* Submissions Chart */}
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4">Monthly Submissions</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={submissionData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="submissions" stroke="#DB2777" activeDot={{ r: 8 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                
                {/* Revenue Chart */}
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4">Monthly Revenue</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis tickFormatter={(value) => `$${value}`} />
                            <Tooltip formatter={(value: number) => `$${value}`} />
                            <Legend />
                            <Line type="monotone" dataKey="revenue" stroke="#16A34A" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Reports;