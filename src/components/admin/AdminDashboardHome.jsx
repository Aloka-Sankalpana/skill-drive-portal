import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboardHome = () => {
  const stats = [
    { title: 'Total Students', value: 125, icon: 'bi-people-fill', color: 'primary', link: '/admin/manage-students' },
    { title: 'Total Teachers', value: 15, icon: 'bi-person-video3', color: 'success', link: '/admin/manage-teachers' },
    { title: 'Total Branches', value: 4, icon: 'bi-geo-alt-fill', color: 'info', link: '/admin/manage-branches' },
    { title: 'Pending Payments', value: 8, icon: 'bi-cash-coin', color: 'danger', link: '/admin/manage-payments' },
  ];

  return (
    <div>
      <h2 className="mb-4">Admin Dashboard</h2>
      <div className="row">
        {stats.map((stat, index) => (
          <div className="col-md-6 col-lg-3 mb-4" key={index}>
            <div className={`card text-white bg-${stat.color} shadow h-100`}>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h5 className="card-title">{stat.title}</h5>
                    <h2 className="fw-bold">{stat.value}</h2>
                  </div>
                  <i className={`bi ${stat.icon}`} style={{ fontSize: '3rem', opacity: 0.5 }}></i>
                </div>
              </div>
              <Link to={stat.link} className="card-footer text-white text-decoration-none">
                View Details <i className="bi bi-arrow-right-circle-fill"></i>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions Section */}
      <div className="card mt-4 shadow-sm">
        <div className="card-header">
          <h4 className="mb-0">Quick Actions</h4>
        </div>
        <div className="card-body text-center">
          <Link to="/admin/manage-schedules" className="btn btn-lg btn-outline-primary m-2">
            <i className="bi bi-calendar-plus-fill me-2"></i>Manage Schedules
          </Link>
          <Link to="/admin/assign-students" className="btn btn-lg btn-outline-secondary m-2">
            <i className="bi bi-person-plus-fill me-2"></i>Assign Students
          </Link>
          <Link to="/admin/manage-payments" className="btn btn-lg btn-outline-success m-2">
            <i className="bi bi-cash-coin me-2"></i>Manage Payments
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardHome;
