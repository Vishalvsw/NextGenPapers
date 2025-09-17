
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { UserRole, Paper, PaperStatus } from '../../types';
import { getPapersByAuthor } from '../../services/api';

const StatCard: React.FC<{ title: string; value: number; colorClass: string; isLoading: boolean }> = ({ title, value, colorClass, isLoading }) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="font-semibold text-lg text-gray-700">{title}</h3>
        {isLoading ? (
            <div className="h-9 w-12 bg-gray-200 rounded animate-pulse mt-1"></div>
        ) : (
            <p className={`text-3xl font-bold ${colorClass}`}>{value}</p>
        )}
    </div>
);

const Dashboard: React.FC = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({ total: 0, pending: 0, accepted: 0, published: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            if (user) {
                setLoading(true);
                try {
                    const papers: Paper[] = await getPapersByAuthor(user.id);
                    const total = papers.length;
                    const pending = papers.filter(p => p.status === PaperStatus.PENDING || p.status === PaperStatus.UNDER_REVIEW || p.status === PaperStatus.REVISION_REQUESTED).length;
                    const accepted = papers.filter(p => p.status === PaperStatus.ACCEPTED).length;
                    const published = papers.filter(p => p.status === PaperStatus.PUBLISHED).length;
                    setStats({ total, pending, accepted, published });
                } catch (error) {
                    console.error("Failed to fetch author stats", error);
                } finally {
                    setLoading(false);
                }
            }
        };
        fetchStats();
    }, [user]);
    
    if (!user) return null;

    return (
        <div className="flex gap-8">
            <Sidebar role={UserRole.AUTHOR} />
            <div className="flex-1 animate-fade-in">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome, {user.name}!</h1>
                <p className="text-gray-600 mb-6">Here's a summary of your activity.</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard title="Total Submissions" value={stats.total} colorClass="text-primary" isLoading={loading} />
                    <StatCard title="Pending / In Review" value={stats.pending} colorClass="text-warning" isLoading={loading} />
                    <StatCard title="Accepted" value={stats.accepted} colorClass="text-accent" isLoading={loading} />
                    <StatCard title="Published" value={stats.published} colorClass="text-success" isLoading={loading} />
                </div>

                <div className="mt-10 bg-white p-8 rounded-lg shadow-lg text-center">
                    <h2 className="text-2xl font-bold text-neutral mb-4">Have a new paper to share?</h2>
                    <p className="text-gray-600 mb-6">Start the submission process now and contribute to the world of knowledge.</p>
                    <Link
                        to="/author/upload"
                        className="bg-secondary text-white font-bold py-3 px-8 rounded-full hover:bg-pink-700 transition duration-300 inline-block"
                    >
                        Submit a New Paper
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
