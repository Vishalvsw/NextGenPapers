
import React, { useState, useEffect } from 'react';
import { getPapers } from '../../services/api';
import { Paper, PaperStatus } from '../../types';

const JournalLibrary: React.FC = () => {
  const [papers, setPapers] = useState<Paper[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchPapers = async () => {
      setLoading(true);
      try {
        const allPapers = await getPapers();
        setPapers(allPapers.filter(p => p.status === PaperStatus.PUBLISHED));
      } catch (error) {
        console.error("Failed to fetch papers", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPapers();
  }, []);

  const filteredPapers = papers.filter(paper =>
    paper.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    paper.authorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (paper.doi && paper.doi.toLowerCase().includes(searchTerm.toLowerCase())) ||
    paper.keywords.some(k => k.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Journal Library</h1>
      
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search by title, author, DOI, or keywords..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-primary focus:border-primary"
        />
      </div>

      {loading ? (
        <p>Loading papers...</p>
      ) : (
        <div className="space-y-6">
          {filteredPapers.length > 0 ? filteredPapers.map(paper => (
            <div key={paper.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <h2 className="text-2xl font-semibold text-primary mb-2">{paper.title}</h2>
              <p className="text-md text-gray-700 mb-1">By <span className="font-medium">{paper.authorName}</span></p>
              <p className="text-sm text-gray-500 mb-3">Published: {new Date(paper.submittedAt).toLocaleDateString()} | DOI: <span className="text-secondary">{paper.doi}</span></p>
              <p className="text-gray-600 mb-4">{paper.abstract}</p>
              <div className="flex flex-wrap gap-2">
                {paper.keywords.map(keyword => (
                  <span key={keyword} className="bg-gray-200 text-gray-800 px-2 py-1 text-xs font-semibold rounded-full">{keyword}</span>
                ))}
              </div>
            </div>
          )) : (
            <div className="text-center py-10 bg-white rounded-lg shadow-md">
                <p className="text-gray-500">No published papers match your search criteria.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default JournalLibrary;
