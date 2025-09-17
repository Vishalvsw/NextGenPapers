
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPaperById, submitReview } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Paper } from '../../types';

type Decision = 'Accept' | 'Reject' | 'Request Revision';

const ReviewPaper: React.FC = () => {
  const { paperId } = useParams<{ paperId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [paper, setPaper] = useState<Paper | null | undefined>(null);
  const [loading, setLoading] = useState(true);
  const [decision, setDecision] = useState<Decision>('Accept');
  const [remarks, setRemarks] = useState('');

  useEffect(() => {
    const fetchPaper = async () => {
      if (paperId) {
        setLoading(true);
        try {
          const fetchedPaper = await getPaperById(paperId);
          setPaper(fetchedPaper);
        } catch (error) {
          console.error("Failed to fetch paper", error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchPaper();
  }, [paperId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!paperId || !user) return;
    
    await submitReview({
        paperId,
        reviewerId: user.id,
        decision,
        remarks,
    });

    alert('Review submitted successfully!');
    navigate('/reviewer/dashboard');
  };

  if (loading) return <div>Loading paper details...</div>;
  if (!paper) return <div>Paper not found.</div>;

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg max-w-4xl mx-auto animate-fade-in">
        <div className="mb-8">
            <h1 className="text-3xl font-bold text-primary">{paper.title}</h1>
            <p className="text-md text-gray-600 mt-1">By {paper.authorName}</p>
            <p className="text-sm text-gray-400">Submitted: {new Date(paper.submittedAt).toLocaleDateString()}</p>
        </div>
        
        <div className="prose max-w-none mb-8">
            <h2 className="text-xl font-semibold">Abstract</h2>
            <p>{paper.abstract}</p>
        </div>

        <div className="mb-8">
             <a href="#" className="bg-secondary text-white font-bold py-2 px-4 rounded hover:bg-pink-700 transition duration-300">
                Download Full Paper (PDF)
            </a>
        </div>
        
        <hr className="my-8" />

        <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-800">Submit Your Review</h2>
            <div>
                <label className="block text-sm font-medium text-gray-700">Decision</label>
                <div className="mt-2 flex space-x-4">
                    {(['Accept', 'Request Revision', 'Reject'] as Decision[]).map(d => (
                         <label key={d} className="flex items-center">
                            <input type="radio" name="decision" value={d} checked={decision === d} onChange={() => setDecision(d)} className="focus:ring-primary h-4 w-4 text-primary border-gray-300" />
                            <span className="ml-2 text-sm">{d}</span>
                        </label>
                    ))}
                </div>
            </div>
            <div>
                <label htmlFor="remarks" className="block text-sm font-medium text-gray-700">Feedback / Remarks</label>
                <textarea id="remarks" rows={8} value={remarks} onChange={(e) => setRemarks(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"></textarea>
            </div>
             <div className="text-right">
              <button type="submit" className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary hover:bg-blue-800">
                Submit Review
              </button>
            </div>
        </form>
    </div>
  );
};

export default ReviewPaper;
