import React from 'react';

const ViewStudentAttendance = () => {
  const attendanceData = [
    { id: 1, name: 'Alice Johnson', attended: 8, total: 10 },
    { id: 2, name: 'Bob Williams', attended: 9, total: 10 },
    { id: 3, name: 'Charlie Brown', attended: 5, total: 12 },
    { id: 4, name: 'Diana Prince', attended: 12, total: 12 },
    { id: 5, name: 'Ethan Hunt', attended: 7, total: 10 },
  ];

  return (
    <div className="card shadow-sm">
      <div className="card-header">
        <h4 className="mb-0"><i className="bi bi-person-check-fill me-2"></i>Student Attendance</h4>
      </div>
      <div className="card-body">
        <div className="mb-3">
          <input type="text" className="form-control" placeholder="Search for a student..." />
        </div>
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th scope="col">Student Name</th>
                <th scope="col">Attended Sessions</th>
                <th scope="col">Total Sessions</th>
                <th scope="col">Attendance Progress</th>
              </tr>
            </thead>
            <tbody>
              {attendanceData.map((student) => {
                const percentage = Math.round((student.attended / student.total) * 100);
                return (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.attended}</td>
                    <td>{student.total}</td>
                    <td>
                      <div className="progress" style={{ height: '20px' }}>
                        <div
                          className="progress-bar"
                          role="progressbar"
                          style={{ width: `${percentage}%` }}
                          aria-valuenow={percentage}
                          aria-valuemin="0"
                          aria-valuemax="100"
                        >
                          {percentage}%
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ViewStudentAttendance;
