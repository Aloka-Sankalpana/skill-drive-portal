import React from 'react';

const ManageStudentAttendance = () => {
  const attendanceData = [
    { id: 1, student: 'Alice Johnson', date: '2024-08-10', status: 'Attended', teacher: 'John Doe' },
    { id: 2, student: 'Charlie Brown', date: '2024-08-12', status: 'Attended', teacher: 'Jane Smith' },
    { id: 3, student: 'Alice Johnson', date: '2024-08-08', status: 'Missed', teacher: 'John Doe' },
    { id: 4, student: 'Bob Williams', date: '2024-08-09', status: 'Attended', teacher: 'Jane Smith' },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Attended':
        return 'badge bg-success';
      case 'Missed':
        return 'badge bg-danger';
      default:
        return 'badge bg-secondary';
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header">
        <h4 className="mb-0"><i className="bi bi-check2-square me-2"></i>Manage Student Attendance</h4>
      </div>
      <div className="card-body">
        <div className="row mb-3">
          <div className="col-md-4">
            <input type="text" className="form-control" placeholder="Search by student name..." />
          </div>
          <div className="col-md-4">
            <input type="date" className="form-control" />
          </div>
          <div className="col-md-4">
            <select className="form-select">
              <option selected>Filter by status...</option>
              <option value="Attended">Attended</option>
              <option value="Missed">Missed</option>
            </select>
          </div>
        </div>
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th scope="col">Student</th>
                <th scope="col">Date</th>
                <th scope="col">Teacher</th>
                <th scope="col">Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {attendanceData.map((record) => (
                <tr key={record.id}>
                  <td>{record.student}</td>
                  <td>{record.date}</td>
                  <td>{record.teacher}</td>
                  <td><span className={getStatusBadge(record.status)}>{record.status}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary">
                      <i className="bi bi-pencil-fill"></i> Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageStudentAttendance;
