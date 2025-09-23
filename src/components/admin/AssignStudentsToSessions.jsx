import React from 'react';

const AssignStudentsToSessions = () => {
  const assignedSessions = [
    { id: 1, student: 'Alice Johnson', session: '2024-08-10, 10:00 AM - John Doe' },
    { id: 2, student: 'Charlie Brown', session: '2024-08-12, 11:00 AM - Jane Smith' },
  ];

  return (
    <div className="container-fluid">
      <div className="card shadow-sm mb-4">
        <div className="card-header">
          <h4 className="mb-0"><i className="bi bi-person-plus-fill me-2"></i>Assign Student to Session</h4>
        </div>
        <div className="card-body">
          <form className="row g-3 align-items-end">
            <div className="col-md-5">
              <label htmlFor="studentSelect" className="form-label">Select Student</label>
              <select id="studentSelect" className="form-select">
                <option selected>Choose student...</option>
                <option value="1">Bob Williams (Unassigned)</option>
                <option value="2">Diana Prince (Unassigned)</option>
              </select>
            </div>
            <div className="col-md-5">
              <label htmlFor="sessionSelect" className="form-label">Select Available Session</label>
              <select id="sessionSelect" className="form-select">
                <option selected>Choose session...</option>
                <option value="1">2024-08-11, 02:00 PM - Theory (John Doe)</option>
                <option value="2">2024-08-13, 09:00 AM - Practical (Jane Smith)</option>
              </select>
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-primary w-100">Assign</button>
            </div>
          </form>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-header">
          <h4 className="mb-0"><i className="bi bi-list-check me-2"></i>Current Assignments</h4>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead className="table-dark">
                <tr>
                  <th scope="col">Student</th>
                  <th scope="col">Assigned Session</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {assignedSessions.map((item) => (
                  <tr key={item.id}>
                    <td>{item.student}</td>
                    <td>{item.session}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-danger">
                        <i className="bi bi-x-lg"></i> Unassign
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignStudentsToSessions;
