import React from 'react';

const TeacherSchedule = () => {
  const scheduleData = [
    { id: 1, date: '2024-08-05', time: '10:00 AM', student: 'Alice Johnson', type: 'Practical', status: 'Booked' },
    { id: 2, date: '2024-08-05', time: '11:00 AM', student: 'Bob Williams', type: 'Practical', status: 'Booked' },
    { id: 3, date: '2024-08-06', time: '09:00 AM', student: 'Charlie Brown', type: 'Theory', status: 'Completed' },
    { id: 4, date: '2024-08-06', time: '10:00 AM', student: 'Diana Prince', type: 'Practical', status: 'Cancelled' },
    { id: 5, date: '2024-08-07', time: '02:00 PM', student: 'Ethan Hunt', type: 'Practical', status: 'Booked' },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return 'badge bg-success';
      case 'Booked':
        return 'badge bg-primary';
      case 'Cancelled':
        return 'badge bg-danger';
      default:
        return 'badge bg-secondary';
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header">
        <h4 className="mb-0"><i className="bi bi-calendar-week-fill me-2"></i>My Schedule</h4>
      </div>
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Time</th>
                <th scope="col">Student</th>
                <th scope="col">Session Type</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {scheduleData.map((item) => (
                <tr key={item.id}>
                  <td>{item.date}</td>
                  <td>{item.time}</td>
                  <td>{item.student}</td>
                  <td>{item.type}</td>
                  <td>
                    <span className={getStatusBadge(item.status)}>{item.status}</span>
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

export default TeacherSchedule;
