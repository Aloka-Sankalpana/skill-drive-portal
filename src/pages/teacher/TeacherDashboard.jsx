import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const TeacherDashboard = () => {
  const location = useLocation();

  const sidebarLinks = [
    { path: '/teacher/dashboard', label: 'Dashboard', icon: 'bi-grid-fill' },
    { path: '/teacher/schedule', label: 'My Schedule', icon: 'bi-calendar-week-fill' },
    { path: '/teacher/attendance', label: 'Student Attendance', icon: 'bi-person-check-fill' },
    { path: '/teacher/sessions', label: 'Manage Sessions', icon: 'bi-gear-fill' },
    { path: '/', label: 'Logout', icon: 'bi-box-arrow-left' },
  ];

  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Sidebar */}
      <div className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark" style={{ width: '280px' }}>
        <Link to="/teacher/dashboard" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none">
          <i className="bi bi-person-video3 me-2" style={{ fontSize: '2rem' }}></i>
          <span className="fs-4">Teacher Portal</span>
        </Link>
        <hr />
        <ul className="nav nav-pills flex-column mb-auto">
          {sidebarLinks.map((link, index) => (
            <li className="nav-item" key={index}>
              <Link
                to={link.path}
                className={`nav-link text-white ${location.pathname === link.path ? 'active' : ''}`}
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

export default TeacherDashboard;
