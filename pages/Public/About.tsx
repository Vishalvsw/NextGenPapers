
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md animate-fade-in">
      <h1 className="text-4xl font-bold text-primary mb-6">About Scholarly</h1>
      <div className="space-y-6 text-lg text-gray-700">
        <p>
          Scholarly is a forward-thinking, open-access academic publisher dedicated to making high-quality research accessible to everyone. We believe that knowledge should have no barriers, and our platform is built on the principles of transparency, efficiency, and collaboration.
        </p>
        <p>
          Our mission is to empower researchers by providing a streamlined and supportive publishing experience. From submission to peer review and final publication, we leverage technology to ensure a rigorous yet rapid process. We connect authors with expert reviewers from around the globe to uphold the highest standards of academic integrity.
        </p>
        <h2 className="text-2xl font-semibold text-neutral pt-4">Our Vision</h2>
        <p>
          We envision a world where scientific and scholarly communication is instantaneous, transparent, and universally accessible. By removing paywalls and simplifying the publishing workflow, we aim to accelerate the pace of discovery and foster a more inclusive global research community.
        </p>
         <h2 className="text-2xl font-semibold text-neutral pt-4">Our Values</h2>
        <ul className="list-disc list-inside space-y-2">
            <li><strong>Integrity:</strong> Upholding the highest standards of academic and ethical conduct.</li>
            <li><strong>Openness:</strong> Championing open access and transparent peer review.</li>
            <li><strong>Innovation:</strong> Continuously improving the publishing process through technology.</li>
            <li><strong>Community:</strong> Building a global network of authors, reviewers, and readers.</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
