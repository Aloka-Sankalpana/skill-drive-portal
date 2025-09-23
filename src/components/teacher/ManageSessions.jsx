import React from 'react';

const ManageSessions = () => {
  const sessionData = [
    { id: 1, date: '2024-08-10', time: '09:00 AM', type: 'Practical', status: 'Available' },
    { id: 2, date: '2024-08-10', time: '10:00 AM', type: 'Practical', status: 'Booked by A. Johnson' },
    { id: 3, date: '2024-08-11', time: '02:00 PM', type: 'Theory', status: 'Available' },
    { id: 4, date: '2024-08-12', time: '11:00 AM', type: 'Practical', status: 'Booked by C. Brown' },
  ];

  return (
    <>
      <div className="card shadow-sm">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h4 className="mb-0"><i className="bi bi-gear-fill me-2"></i>Manage Sessions</h4>
          <button
            className="btn btn-primary"
            data-bs-toggle="modal"
            data-bs-target="#sessionModal"
          >
            <i className="bi bi-plus-circle-fill me-2"></i>Add New Session
          </button>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Time</th>
                  <th scope="col">Session Type</th>
                  <th scope="col">Status</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {sessionData.map((session) => (
                  <tr key={session.id}>
                    <td>{session.date}</td>
                    <td>{session.time}</td>
                    <td>{session.type}</td>
                    <td>
                      <span className={`badge ${session.status === 'Available' ? 'bg-success' : 'bg-secondary'}`}>
                        {session.status}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2" data-bs-toggle="modal" data-bs-target="#sessionModal">
                        <i className="bi bi-pencil-fill"></i>
                      </button>
                      <button className="btn btn-sm btn-outline-danger">
                        <i className="bi bi-trash-fill"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Session Modal */}
      <div className="modal fade" id="sessionModal" tabIndex="-1" aria-labelledby="sessionModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="sessionModalLabel">Add/Edit Session</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-3">
                  <label htmlFor="sessionDate" className="form-label">Date</label>
                  <input type="date" className="form-control" id="sessionDate" />
                </div>
                <div className="mb-3">
                  <label htmlFor="sessionTime" className="form-label">Time</label>
                  <input type="time" className="form-control" id="sessionTime" />
                </div>
                <div className="mb-3">
                  <label htmlFor="sessionType" className="form-label">Session Type</label>
                  <select className="form-select" id="sessionType">
                    <option value="Practical">Practical</option>
                    <option value="Theory">Theory</option>
                  </select>
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
              <button type="button" className="btn btn-primary">Save Changes</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ManageSessions;
