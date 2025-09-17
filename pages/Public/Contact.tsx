
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md animate-fade-in max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-primary mb-6 text-center">Get in Touch</h1>
      <p className="text-lg text-gray-700 mb-8 text-center">
        We're here to help. Whether you have a question about a submission, our policies, or anything else, our team is ready to answer all your questions.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-semibold text-neutral mb-4">Contact Information</h2>
          <div className="space-y-4 text-gray-600">
             <p><strong>Address:</strong> 123 Research Lane, Knowledge City, 12345</p>
             <p><strong>Email:</strong> contact@scholarly.com</p>
             <p><strong>Phone:</strong> +1 (234) 567-890</p>
          </div>
        </div>
        
        <form className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
            <input type="text" id="name" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
            <input type="email" id="email" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
            <textarea id="message" rows={4} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"></textarea>
          </div>
          <div>
            <button type="submit" className="w-full py-3 px-4 bg-secondary text-white font-semibold rounded-md shadow-sm hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
