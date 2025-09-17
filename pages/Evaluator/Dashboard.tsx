
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getPapersForReviewer } from '../../services/api';
import { Paper, UserRole } from '../../types';
import Sidebar from '../../components/Sidebar';
import PaperStatusBadge from '../../components/PaperStatusBadge';

const ReviewerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [papers, setPapers] = useState<Paper[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const fetchPapers = async () => {
        setLoading(true);
        try {
          const assignedPapers = await getPapersForReviewer(user.id);
          setPapers(assignedPapers);
        } catch (error) {
          console.error("Failed to fetch papers", error);
        } finally {
          setLoading(false);
        }
      };
      fetchPapers();
    }
  }, [user]);

  if (!user) return null;

  return (
    <div className="flex gap-8">
      <Sidebar role={UserRole.REVIEWER} />
      <div className="flex-1 animate-fade-in">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Assigned Papers for Review</h1>
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Author</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr><td colSpan={5} className="text-center py-4">Loading...</td></tr>
              ) : papers.length > 0 ? papers.map(paper => (
                <tr key={paper.id}>
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{paper.title}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{paper.authorName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(paper.submittedAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap"><PaperStatusBadge status={paper.status} /></td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Link to={`/reviewer/review/${paper.id}`} className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-800">
                        Review Paper
                    </Link>
                  </td>
                </tr>
              )) : (
                 <tr><td colSpan={5} className="text-center py-4 text-gray-500">No papers are currently assigned to you.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReviewerDashboard;
