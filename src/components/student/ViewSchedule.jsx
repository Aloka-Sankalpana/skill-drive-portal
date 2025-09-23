import React from 'react';

const ViewSchedule = () => {
  const scheduleData = [
    { id: 1, date: '2024-08-01', time: '10:00 AM', instructor: 'John Doe', type: 'Practical', status: 'Completed' },
    { id: 2, date: '2024-08-03', time: '02:00 PM', instructor: 'Jane Smith', type: 'Theory', status: 'Completed' },
    { id: 3, date: '2024-08-05', time: '10:00 AM', instructor: 'John Doe', type: 'Practical', status: 'Booked' },
    { id: 4, date: '2024-08-08', time: '11:00 AM', instructor: 'Emily White', type: 'Practical', status: 'Booked' },
    { id: 5, date: '2024-08-10', time: '02:00 PM', instructor: 'Jane Smith', type: 'Theory', status: 'Booked' },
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
                <th scope="col">Instructor</th>
                <th scope="col">Session Type</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {scheduleData.map((item) => (
                <tr key={item.id}>
                  <td>{item.date}</td>
                  <td>{item.time}</td>
                  <td>{item.instructor}</td>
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

export default ViewSchedule;
