
import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return '/';
    switch (user.role) {
      case UserRole.AUTHOR:
        return '/author/dashboard';
      case UserRole.REVIEWER:
        return '/reviewer/dashboard';
      case UserRole.PUBLISHER:
        return '/publisher/dashboard';
      case UserRole.ADMIN:
        return '/admin/dashboard';
      default:
        return '/';
    }
  };

  const baseNavClasses = "px-3 py-2 rounded-md text-sm font-medium";
  const activeNavClasses = "bg-primary text-white";
  const inactiveNavClasses = "text-gray-700 hover:bg-gray-200 hover:text-gray-900";
  
  const navLinkClass = ({ isActive }: {isActive: boolean}) => `${baseNavClasses} ${isActive ? activeNavClasses : inactiveNavClasses}`;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 text-2xl font-bold text-primary">
              Scholarly
            </Link>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <NavLink to="/" className={navLinkClass} end>Home</NavLink>
                <NavLink to="/journal" className={navLinkClass}>Journal</NavLink>
                <NavLink to="/about" className={navLinkClass}>About</NavLink>
                <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
              </div>
            </div>
          </div>
          <div className="flex items-center">
            {user ? (
              <div className="ml-4 flex items-center md:ml-6">
                <span className="text-gray-600 mr-4">Welcome, {user.name}</span>
                <Link to={getDashboardLink()} className="bg-secondary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-pink-700 mr-2">
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-300"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden md:block">
                 <Link to="/login" className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm font-medium">Login</Link>
                 <Link to="/register" className="ml-4 bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-800">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
