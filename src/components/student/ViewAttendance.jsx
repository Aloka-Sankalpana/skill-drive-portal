import React from 'react';

const ViewAttendance = () => {
  const attendanceSummary = {
    totalSessions: 20,
    attended: 15,
    missed: 2,
    upcoming: 3,
  };

  const attendancePercentage = (attendanceSummary.attended / attendanceSummary.totalSessions) * 100;

  const sessionDetails = [
    { date: '2024-07-20', type: 'Practical', status: 'Attended' },
    { date: '2024-07-22', type: 'Theory', status: 'Attended' },
    { date: '2024-07-24', type: 'Practical', status: 'Missed' },
    { date: '2024-07-26', type: 'Practical', status: 'Attended' },
    { date: '2024-07-28', type: 'Theory', status: 'Attended' },
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Attended':
        return <i className="bi bi-check-circle-fill text-success"></i>;
      case 'Missed':
        return <i className="bi bi-x-circle-fill text-danger"></i>;
      default:
        return <i className="bi bi-hourglass-split text-secondary"></i>;
    }
  };

  return (
    <div className="container-fluid">
      <div className="card shadow-sm mb-4">
        <div className="card-header">
          <h4 className="mb-0"><i className="bi bi-check-circle-fill me-2"></i>Attendance Summary</h4>
        </div>
        <div className="card-body">
          <div className="row text-center">
            <div className="col-md-3">
              <h5>Total Sessions</h5>
              <p className="fs-3 fw-bold">{attendanceSummary.totalSessions}</p>
            </div>
            <div className="col-md-3">
              <h5>Attended</h5>
              <p className="fs-3 fw-bold text-success">{attendanceSummary.attended}</p>
            </div>
            <div className="col-md-3">
              <h5>Missed</h5>
              <p className="fs-3 fw-bold text-danger">{attendanceSummary.missed}</p>
            </div>
            <div className="col-md-3">
              <h5>Upcoming</h5>
              <p className="fs-3 fw-bold text-info">{attendanceSummary.upcoming}</p>
            </div>
          </div>
          <hr />
          <h5 className="mt-4">Overall Progress</h5>
          <div className="progress" style={{ height: '25px' }}>
            <div
              className="progress-bar progress-bar-striped bg-success"
              role="progressbar"
              style={{ width: `${attendancePercentage}%` }}
              aria-valuenow={attendancePercentage}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              {Math.round(attendancePercentage)}%
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-header">
          <h4 className="mb-0"><i className="bi bi-list-check me-2"></i>Session Details</h4>
        </div>
        <div className="card-body">
          <ul className="list-group list-group-flush">
            {sessionDetails.map((session, index) => (
              <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <strong>{session.date}</strong> - {session.type}
                </div>
                <span className="fs-4">{getStatusIcon(session.status)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ViewAttendance;
