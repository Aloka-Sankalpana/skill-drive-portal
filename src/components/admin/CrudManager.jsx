import React from 'react';

const CrudManager = ({ title, columns, data, formFields, icon }) => {
  const modalId = `crudModal-${title.replace(/\s+/g, '')}`;

  return (
    <>
      <div className="card shadow-sm">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h4 className="mb-0">
            <i className={`bi ${icon} me-2`}></i>{title}
          </h4>
          <button
            className="btn btn-primary"
            data-bs-toggle="modal"
            data-bs-target={`#${modalId}`}
          >
            <i className="bi bi-plus-circle-fill me-2"></i>Add New
          </button>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  {columns.map((col) => <th scope="col" key={col}>{col}</th>)}
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row) => (
                  <tr key={row.id}>
                    {columns.map((col) => <td key={`${row.id}-${col}`}>{row[col.toLowerCase().replace(/\s+/g, '_')] || 'N/A'}</td>)}
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2" data-bs-toggle="modal" data-bs-target={`#${modalId}`}>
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

      {/* Modal */}
      <div className="modal fade" id={modalId} tabIndex="-1" aria-labelledby={`${modalId}Label`} aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id={`${modalId}Label`}>Add/Edit {title.slice(7)}</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form>
                {formFields.map((field) => (
                  <div className="mb-3" key={field.name}>
                    <label htmlFor={field.name} className="form-label">{field.label}</label>
                    <input
                      type={field.type}
                      className="form-control"
                      id={field.name}
                      name={field.name}
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                    />
                  </div>
                ))}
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

export default CrudManager;
