import React from 'react';
import { Link } from 'react-router-dom';

const TeacherDashboardHome = () => {
  return (
    <div>
      <h2 className="mb-4">Welcome, Teacher!</h2>
      <div className="row">

        {/* Upcoming Session Card */}
        <div className="col-md-6 mb-4">
          <div className="card text-white bg-primary shadow">
            <div className="card-body">
              <h5 className="card-title"><i className="bi bi-calendar-event-fill me-2"></i>Next Session</h5>
              <p className="card-text">
                Your next session is with <strong>Alice Johnson</strong> on <strong>2024-07-28 at 11:00 AM</strong>.
              </p>
              <Link to="/teacher/schedule" className="btn btn-light">View Full Schedule</Link>
            </div>
          </div>
        </div>

        {/* Student Attendance Card */}
        <div className="col-md-6 mb-4">
          <div className="card text-dark bg-warning shadow">
            <div className="card-body">
              <h5 className="card-title"><i className="bi bi-person-check-fill me-2"></i>Recent Attendance</h5>
              <p className="card-text">
                You marked <strong>Bob Williams</strong> as 'Attended' for the session on 2024-07-27.
              </p>
              <Link to="/teacher/attendance" className="btn btn-dark">View Student Attendance</Link>
            </div>
          </div>
        </div>

        {/* Manage Sessions Card */}
        <div className="col-md-12 mb-4">
          <div className="card text-white bg-success shadow">
            <div className="card-body">
              <h5 className="card-title"><i className="bi bi-gear-fill me-2"></i>Manage Your Sessions</h5>
              <p className="card-text">
                Create new available session slots, update existing ones, or cancel sessions as needed.
              </p>
              <Link to="/teacher/sessions" className="btn btn-light">Go to Session Management</Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TeacherDashboardHome;
