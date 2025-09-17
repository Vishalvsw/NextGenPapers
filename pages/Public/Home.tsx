
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="animate-fade-in text-center">
      {/* Hero Section */}
      <section className="py-20 bg-white rounded-lg shadow-lg">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl font-extrabold text-primary mb-4">
            Share Your Research with the World
          </h1>
          <p className="text-xl text-neutral mb-8 max-w-3xl mx-auto">
            Scholarly offers a streamlined, transparent, and prestigious platform for publishing your academic work. Join a community of researchers dedicated to advancing knowledge.
          </p>
          <div className="space-x-4">
            <Link to="/author/upload" className="bg-secondary text-white font-bold py-3 px-8 rounded-full hover:bg-pink-700 transition duration-300">
              Submit Your Paper
            </Link>
            <Link to="/journal" className="bg-gray-200 text-neutral font-bold py-3 px-8 rounded-full hover:bg-gray-300 transition duration-300">
              Browse Journal
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-neutral mb-12">Why Publish with Scholarly?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="p-8 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl text-accent mb-4">🚀</div>
              <h3 className="text-xl font-semibold mb-2">Efficient Peer Review</h3>
              <p className="text-gray-600">Our streamlined process ensures your research is reviewed quickly and thoroughly by experts in your field.</p>
            </div>
            <div className="p-8 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl text-accent mb-4">🌍</div>
              <h3 className="text-xl font-semibold mb-2">Global Reach</h3>
              <p className="text-gray-600">Published papers are indexed and discoverable globally, maximizing the impact and visibility of your work.</p>
            </div>
            <div className="p-8 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl text-accent mb-4">🔒</div>
              <h3 className="text-xl font-semibold mb-2">Author-Centric</h3>
              <p className="text-gray-600">You retain copyright, and our dedicated dashboards provide full transparency on your submission status.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-4">Ready to Make an Impact?</h2>
          <p className="text-lg mb-8">
            Become a part of our growing community of innovators and thought leaders.
          </p>
          <Link to="/register" className="bg-white text-primary font-bold py-3 px-8 rounded-full hover:bg-gray-200 transition duration-300">
            Create an Account
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
