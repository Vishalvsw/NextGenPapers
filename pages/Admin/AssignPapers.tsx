import React, { useState, useEffect } from 'react';
import { getPapers, getReviewers, assignReviewerToPaper } from '../../services/api';
import { Paper, User, PaperStatus } from '../../types';
import Sidebar from '../../components/Sidebar';
import { UserRole } from '../../types';

const AssignPapers: React.FC = () => {
  const [papers, setPapers] = useState<Paper[]>([]);
  const [reviewers, setReviewers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReviewer, setSelectedReviewer] = useState<Record<string, string>>({});

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [allPapers, allReviewers] = await Promise.all([getPapers(), getReviewers()]);
        setPapers(allPapers.filter(p => p.status === PaperStatus.PENDING));
        setReviewers(allReviewers);
      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleAssign = async (paperId: string) => {
    const reviewerId = selectedReviewer[paperId];
    if (!reviewerId) {
      alert('Please select a reviewer.');
      return;
    }
    
    const result = await assignReviewerToPaper(paperId, reviewerId);
    if (result.success) {
      alert(`Paper assigned to reviewer successfully!`);
      // Refresh list
      setPapers(papers.filter(p => p.id !== paperId));
    } else {
        // FIX: The `result` object's type is a union. When `result.success` is false,
        // TypeScript isn't narrowing the type sufficiently. Using the `in` operator
        // acts as a type guard to confirm the `message` property exists before access.
        if ('message' in result) {
            alert(`Failed to assign paper: ${result.message}`);
        } else {
            alert(`Failed to assign paper: An unknown error occurred.`);
        }
    }
  };

  const handleSelectChange = (paperId: string, reviewerId: string) => {
    setSelectedReviewer(prev => ({ ...prev, [paperId]: reviewerId }));
  };

  return (
    <div className="flex gap-8">
      <Sidebar role={UserRole.ADMIN} />
      <div className="flex-1 animate-fade-in">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Assign Papers to Reviewers</h1>
        <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Paper Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Author</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assign To</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr><td colSpan={4} className="text-center py-4">Loading pending papers...</td></tr>
              ) : papers.length > 0 ? papers.map(paper => (
                <tr key={paper.id}>
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{paper.title}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{paper.authorName}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select 
                      value={selectedReviewer[paper.id] || ''}
                      onChange={(e) => handleSelectChange(paper.id, e.target.value)}
                      className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
                    >
                      <option value="" disabled>Select a reviewer</option>
                      {reviewers.map(reviewer => (
                        <option key={reviewer.id} value={reviewer.id}>{reviewer.name}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button 
                      onClick={() => handleAssign(paper.id)}
                      className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-800 disabled:bg-gray-400"
                      disabled={!selectedReviewer[paper.id]}
                    >
                      Assign
                    </button>
                  </td>
                </tr>
              )) : (
                 <tr><td colSpan={4} className="text-center py-4 text-gray-500">No papers are pending assignment.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AssignPapers;
