
import React, { useState, useEffect } from 'react';
import { getPapers, publishPaper } from '../../services/api';
import { Paper, PaperStatus, UserRole } from '../../types';
import Sidebar from '../../components/Sidebar';
import PaperStatusBadge from '../../components/PaperStatusBadge';

const PublisherDashboard: React.FC = () => {
    const [papers, setPapers] = useState<Paper[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchPapers = async () => {
        setLoading(true);
        try {
            const allPapers = await getPapers();
            setPapers(allPapers.filter(p => p.status === PaperStatus.ACCEPTED));
        } catch (error) {
            console.error("Failed to fetch papers", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPapers();
    }, []);

    const handlePublish = async (paperId: string) => {
        const result = await publishPaper(paperId);
        if (result.success) {
            alert('Paper published successfully!');
            fetchPapers(); // Refresh the list
        } else {
            if ('message' in result) {
                alert(`Failed to publish paper: ${result.message}`);
            } else {
                alert('Failed to publish paper: An unknown error occurred.');
            }
        }
    };
    
    return (
        <div className="flex gap-8">
            <Sidebar role={UserRole.PUBLISHER} />
            <div className="flex-1 animate-fade-in">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Accepted Papers</h1>
                <p className="text-gray-600 mb-6">These papers have been accepted and are ready for final publication.</p>
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Author</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {loading ? (
                                <tr><td colSpan={4} className="text-center py-4">Loading accepted papers...</td></tr>
                            ) : papers.length > 0 ? papers.map(paper => (
                                <tr key={paper.id}>
                                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{paper.title}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{paper.authorName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap"><PaperStatusBadge status={paper.status} /></td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <button 
                                            onClick={() => handlePublish(paper.id)}
                                            className="bg-success text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700">
                                            Publish
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan={4} className="text-center py-4 text-gray-500">No papers are currently awaiting publication.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default PublisherDashboard;