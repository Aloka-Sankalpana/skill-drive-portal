import React from 'react';
import { Link } from 'react-router-dom';

const StudentDashboardHome = () => {
  return (
    <div>
      <h2 className="mb-4">Welcome, Student!</h2>
      <div className="row">

        {/* Upcoming Session Card */}
        <div className="col-md-6 mb-4">
          <div className="card text-white bg-primary shadow">
            <div className="card-body">
              <h5 className="card-title"><i className="bi bi-calendar-event-fill me-2"></i>Upcoming Session</h5>
              <p className="card-text">
                Your next driving session is on <strong>2024-07-28 at 10:00 AM</strong> with Mr. John Doe.
              </p>
              <Link to="/student/schedule" className="btn btn-light">View Full Schedule</Link>
            </div>
          </div>
        </div>

        {/* Recent Payment Card */}
        <div className="col-md-6 mb-4">
          <div className="card text-white bg-success shadow">
            <div className="card-body">
              <h5 className="card-title"><i className="bi bi-wallet-fill me-2"></i>Recent Payment</h5>
              <p className="card-text">
                You made a payment of <strong>$50.00</strong> on 2024-07-20 for the practical session package.
              </p>
              <Link to="/student/payments" className="btn btn-light">View Payment History</Link>
            </div>
          </div>
        </div>

        {/* Attendance Card */}
        <div className="col-md-6 mb-4">
          <div className="card text-dark bg-warning shadow">
            <div className="card-body">
              <h5 className="card-title"><i className="bi bi-person-check-fill me-2"></i>Attendance Progress</h5>
              <p className="card-text">
                You have attended <strong>8 out of 10</strong> required sessions. Keep up the good work!
              </p>
              <Link to="/student/attendance" className="btn btn-dark">View Attendance Details</Link>
            </div>
          </div>
        </div>

        {/* Help Desk Card */}
        <div className="col-md-6 mb-4">
          <div className="card text-white bg-info shadow">
            <div className="card-body">
              <h5 className="card-title"><i className="bi bi-info-circle-fill me-2"></i>Need Help?</h5>
              <p className="card-text">
                Have questions or need support? Visit our help desk to get assistance.
              </p>
              <Link to="/student/help-desk" className="btn btn-light">Go to Help Desk</Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default StudentDashboardHome;
