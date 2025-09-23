import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const AdminDashboard = () => {
  const location = useLocation();

  const sidebarLinks = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: 'bi-grid-1x2-fill' },
    { path: '/admin/manage-teachers', label: 'Manage Teachers', icon: 'bi-person-video3' },
    { path: '/admin/manage-students', label: 'Manage Students', icon: 'bi-people-fill' },
    { path: '/admin/manage-branches', label: 'Manage Branches', icon: 'bi-geo-alt-fill' },
    { path: '/admin/manage-admins', label: 'Manage Admins', icon: 'bi-person-workspace' },
    { path: '/admin/manage-classes', label: 'Manage Classes', icon: 'bi-book-half' },
    { path: '/admin/manage-schedules', label: 'Manage Schedules', icon: 'bi-calendar-plus-fill' },
    { path: '/admin/assign-students', label: 'Assign Students', icon: 'bi-person-plus-fill' },
    { path: '/admin/manage-attendance', label: 'Manage Attendance', icon: 'bi-check2-square' },
    { path: '/admin/manage-payments', label: 'Manage Payments', icon: 'bi-cash-coin' },
    { path: '/', label: 'Logout', icon: 'bi-box-arrow-left' },
  ];

  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Sidebar */}
      <div className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark" style={{ width: '280px' }}>
        <Link to="/admin/dashboard" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none">
          <i className="bi bi-shield-lock-fill me-2" style={{ fontSize: '2rem' }}></i>
          <span className="fs-4">Admin Panel</span>
        </Link>
        <hr />
        <ul className="nav nav-pills flex-column mb-auto">
          {sidebarLinks.map((link, index) => (
            <li className="nav-item" key={index}>
              <Link
                to={link.path}
                className={`nav-link text-white ${location.pathname.startsWith(link.path) && link.path !== '/' ? 'active' : ''}`}
              >
                <i className={`bi ${link.icon} me-2`}></i>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminDashboard;
