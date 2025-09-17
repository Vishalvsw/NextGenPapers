import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getPapersByAuthor, submitRevision } from '../../services/api';
import { Paper, UserRole, PaperStatus } from '../../types';
import Sidebar from '../../components/Sidebar';
import PaperStatusBadge from '../../components/PaperStatusBadge';

const RevisionModal: React.FC<{
  paper: Paper;
  onClose: () => void;
  onSuccess: () => void;
}> = ({ paper, onClose, onSuccess }) => {
    const [file, setFile] = useState<File | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) {
            alert("Please select a file to upload.");
            return;
        }
        setIsSubmitting(true);
        try {
            const result = await submitRevision(paper.id, file);
            if (result.success) {
                alert("Revision submitted successfully!");
                onSuccess();
            } else {
                alert("Failed to submit revision. Please try again.");
            }
        } catch (error) {
            console.error("Error submitting revision:", error);
            alert("An error occurred. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-lg animate-fade-in">
                <h2 className="text-2xl font-bold mb-4">Upload Revision</h2>
                <p className="mb-2"><strong>Paper:</strong> {paper.title}</p>
                <form onSubmit={handleSubmit}>
                    <div className="mt-4">
                        <label htmlFor="revision-file" className="block text-sm font-medium text-gray-700">Revised Manuscript (PDF)</label>
                        <input
                            id="revision-file"
                            type="file"
                            accept=".pdf"
                            onChange={handleFileChange}
                            required
                            className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-primary hover:file:bg-blue-100"
                        />
                         {file && <p className="text-sm text-green-600 mt-2">Selected: {file.name}</p>}
                    </div>
                    <div className="mt-6 flex justify-end space-x-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">
                            Cancel
                        </button>
                        <button type="submit" disabled={isSubmitting || !file} className="px-4 py-2 bg-secondary text-white rounded-md hover:bg-pink-700 disabled:bg-gray-400">
                            {isSubmitting ? 'Submitting...' : 'Submit Revision'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const MySubmissions: React.FC = () => {
  const { user } = useAuth();
  const [papers, setPapers] = useState<Paper[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalPaper, setModalPaper] = useState<Paper | null>(null);

  const fetchPapers = useCallback(async () => {
    if (user) {
        setLoading(true);
        try {
            const authorPapers = await getPapersByAuthor(user.id);
            setPapers(authorPapers.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()));
        } catch (error) {
            console.error("Failed to fetch submissions", error);
        } finally {
            setLoading(false);
        }
    }
  }, [user]);

  useEffect(() => {
    fetchPapers();
  }, [fetchPapers]);
  
  const handleRevisionSuccess = () => {
    setModalPaper(null);
    fetchPapers(); // Refresh the list
  }

  if (!user) return null;

  return (
    <div className="flex gap-8">
      <Sidebar role={UserRole.AUTHOR} />
      <div className="flex-1 animate-fade-in">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">My Submissions</h1>
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Title
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Submitted On
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                 <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={4} className="text-center py-4">Loading your submissions...</td>
                </tr>
              ) : papers.length > 0 ? (
                papers.map(paper => (
                  <tr key={paper.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{paper.title}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{new Date(paper.submittedAt).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <PaperStatusBadge status={paper.status} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {paper.status === PaperStatus.REVISION_REQUESTED && (
                        <button
                            onClick={() => setModalPaper(paper)}
                            className="text-white bg-accent px-3 py-1 rounded-md hover:bg-amber-600"
                        >
                            Upload Revision
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center py-4 text-gray-500">You have not submitted any papers yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
       {modalPaper && <RevisionModal paper={modalPaper} onClose={() => setModalPaper(null)} onSuccess={handleRevisionSuccess} />}
    </div>
  );
};

export default MySubmissions;