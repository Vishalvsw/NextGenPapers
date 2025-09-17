
import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { UserRole } from './types';

// Public Pages
import Home from './pages/Public/Home';
import JournalLibrary from './pages/Public/JournalLibrary';
import About from './pages/Public/About';
import Contact from './pages/Public/Contact';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';

// Author Pages
import AuthorDashboard from './pages/User/Dashboard';
import MySubmissions from './pages/User/MySubmissions';
import PaymentHistory from './pages/User/PaymentHistory';

// Reviewer Pages
import ReviewerDashboard from './pages/Evaluator/Dashboard';
import ReviewPaper from './pages/Evaluator/ReviewPaper';

// Publisher Pages
import PublisherDashboard from './pages/Publisher/Dashboard';
import ManagePublications from './pages/Publisher/ManagePublications';

// Statically imported Admin Pages
import ManageUsers from './pages/Admin/ManageUsers';
import AssignPapers from './pages/Admin/AssignPapers';

// Dynamically (lazily) imported Pages to prevent startup crash
const AdminDashboard = lazy(() => import('./pages/Admin/Dashboard'));
const Reports = lazy(() => import('./pages/Admin/Reports'));
const UploadPaper = lazy(() => import('./pages/User/UploadPaper'));


interface ProtectedRouteProps {
  allowedRoles: UserRole[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>; // Or a proper loader component
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return allowedRoles.includes(user.role) ? <Outlet /> : <Navigate to="/" replace />;
};


const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<div className="text-center p-8">Loading Page...</div>}>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/journal" element={<JournalLibrary />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Author Routes */}
        <Route element={<ProtectedRoute allowedRoles={[UserRole.AUTHOR]} />}>
          <Route path="/author/dashboard" element={<AuthorDashboard />} />
          <Route path="/author/upload" element={<UploadPaper />} />
          <Route path="/author/submissions" element={<MySubmissions />} />
          <Route path="/author/payments" element={<PaymentHistory />} />
        </Route>

        {/* Reviewer Routes */}
        <Route element={<ProtectedRoute allowedRoles={[UserRole.REVIEWER]} />}>
          <Route path="/reviewer/dashboard" element={<ReviewerDashboard />} />
          <Route path="/reviewer/review/:paperId" element={<ReviewPaper />} />
        </Route>
        
        {/* Publisher Routes */}
        <Route element={<ProtectedRoute allowedRoles={[UserRole.PUBLISHER]} />}>
          <Route path="/publisher/dashboard" element={<PublisherDashboard />} />
          <Route path="/publisher/manage" element={<ManagePublications />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]} />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<ManageUsers />} />
          <Route path="/admin/assign" element={<AssignPapers />} />
          <Route path="/admin/reports" element={<Reports />} />
        </Route>

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
