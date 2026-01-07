import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-10">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white">JobPortal</h2>
            <p className="mt-3 text-sm leading-relaxed">
              Find your dream job, connect with top companies, and build your career with us.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Company</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">About Us</li>
              <li className="hover:text-white cursor-pointer">Careers</li>
              <li className="hover:text-white cursor-pointer">Blog</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* For Job Seekers */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Job Seekers</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Browse Jobs</li>
              <li className="hover:text-white cursor-pointer">Saved Jobs</li>
              <li className="hover:text-white cursor-pointer">Applied Jobs</li>
              <li className="hover:text-white cursor-pointer">Profile</li>
            </ul>
          </div>

          {/* For Employers */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Employers</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Post a Job</li>
              <li className="hover:text-white cursor-pointer">Manage Jobs</li>
              <li className="hover:text-white cursor-pointer">Candidates</li>
              <li className="hover:text-white cursor-pointer">Dashboard</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between">
          
          <p className="text-sm">
            © {new Date().getFullYear()} JobPortal. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer">LinkedIn</span>
            <span className="hover:text-white cursor-pointer">Twitter</span>
            <span className="hover:text-white cursor-pointer">GitHub</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

