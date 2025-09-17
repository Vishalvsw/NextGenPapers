
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { UserRole } from '../types';

interface SidebarProps {
  role: UserRole;
}

const getLinksForRole = (role: UserRole) => {
  switch (role) {
    case UserRole.AUTHOR:
      return [
        { path: '/author/dashboard', label: 'Dashboard', icon: '🏠' },
        { path: '/author/upload', label: 'Upload Paper', icon: '📄' },
        { path: '/author/submissions', label: 'My Submissions', icon: '📂' },
        { path: '/author/payments', label: 'Payment History', icon: '💰' },
      ];
    case UserRole.REVIEWER:
      return [
        { path: '/reviewer/dashboard', label: 'Assigned Papers', icon: '📝' },
      ];
    case UserRole.PUBLISHER:
      return [
        { path: '/publisher/dashboard', label: 'Accepted Papers', icon: '✅' },
        { path: '/publisher/manage', label: 'Manage Publications', icon: '📚' },
      ];
    case UserRole.ADMIN:
      return [
        { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
        { path: '/admin/users', label: 'Manage Users', icon: '👥' },
        { path: '/admin/assign', label: 'Assign Papers', icon: '👉' },
        { path: '/admin/reports', label: 'Reports', icon: '📈' },
      ];
    default:
      return [];
  }
};

const Sidebar: React.FC<SidebarProps> = ({ role }) => {
  const links = getLinksForRole(role);
  const location = useLocation();

  const baseClasses = "flex items-center px-4 py-3 text-gray-700 rounded-lg";
  const activeClasses = "bg-primary text-white font-semibold shadow";
  const inactiveClasses = "hover:bg-gray-200";

  return (
    <aside className="w-64 bg-white p-4 rounded-lg shadow-lg">
      <nav>
        <ul>
          {links.map(link => (
            <li key={link.path} className="mb-2">
              <NavLink
                to={link.path}
                className={`${baseClasses} ${location.pathname.startsWith(link.path) ? activeClasses : inactiveClasses}`}
              >
                <span className="mr-3 text-lg">{link.icon}</span>
                <span>{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
