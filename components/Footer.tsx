
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral text-white">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h2 className="text-xl font-bold mb-4">Scholarly</h2>
            <p className="text-gray-300">
              Advancing research through seamless and transparent publishing.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-secondary">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-secondary">Contact</Link></li>
              <li><Link to="/journal" className="hover:text-secondary">Browse Journal</Link></li>
              <li><Link to="#" className="hover:text-secondary">Policies</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">For Authors</h3>
            <ul className="space-y-2">
              <li><Link to="/author/upload" className="hover:text-secondary">Submit Paper</Link></li>
              <li><Link to="#" className="hover:text-secondary">Submission Guidelines</Link></li>
              <li><Link to="#" className="hover:text-secondary">Publication Fees</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Stay Connected</h3>
            {/* Social media icons would go here */}
            <p className="text-gray-300 mt-4">
              Subscribe to our newsletter for the latest updates.
            </p>
             <div className="mt-2 flex">
                <input type="email" placeholder="Your email" className="w-full px-3 py-2 rounded-l-md text-gray-800" />
                <button className="bg-secondary px-4 py-2 rounded-r-md hover:bg-pink-700">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-4 text-center text-gray-400">
          &copy; {new Date().getFullYear()} Scholarly Publishing. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
