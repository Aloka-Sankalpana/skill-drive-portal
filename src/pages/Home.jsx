import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={{ overflowX: 'hidden' }}>
      <Navbar />

      {/* Hero Section */}
      <div className="container-fluid bg-dark text-white text-center p-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <h1 className="display-3 fw-bold">Skill Drive Management System</h1>
            <p className="lead mt-3">
              The all-in-one solution for driving schools, instructors, and students.
              Streamline scheduling, manage payments, and track progress with ease.
            </p>
          </div>
        </div>
      </div>

      {/* Portals Section */}
      <div className="container my-5">
        <h2 className="text-center mb-4 fw-bold">User Portals</h2>
        <div className="row text-center">

          {/* Student Portal Card */}
          <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <i className="bi bi-person-badge-fill display-4 text-primary mb-3"></i>
                <h5 className="card-title">Student Portal</h5>
                <p className="card-text">Access your schedule, view payment history, and track your attendance.</p>
                <Link to="/login-student" className="btn btn-primary">Go to Student Login</Link>
              </div>
            </div>
          </div>

          {/* Teacher Portal Card */}
          <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <i className="bi bi-clipboard-data-fill display-4 text-success mb-3"></i>
                <h5 className="card-title">Teacher Portal</h5>
                <p className="card-text">View your schedule, manage sessions, and track student attendance.</p>
                <Link to="/login-teacher" className="btn btn-success">Go to Teacher Login</Link>
              </div>
            </div>
          </div>

          {/* Admin Portal Card */}
          <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <i className="bi bi-person-workspace display-4 text-info mb-3"></i>
                <h5 className="card-title">Admin Portal</h5>
                <p className="card-text">Manage teachers, students, branches, schedules, and payments.</p>
                <Link to="/admin-login" className="btn btn-info">Go to Admin Login</Link>
              </div>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Home