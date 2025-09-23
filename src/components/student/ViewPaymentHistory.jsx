import React from 'react';

const ViewPaymentHistory = () => {
  const paymentData = [
    { id: 1, date: '2024-07-20', amount: '$50.00', method: 'Credit Card', status: 'Paid', description: 'Practical Session Package' },
    { id: 2, date: '2024-07-05', amount: '$25.00', method: 'PayPal', status: 'Paid', description: 'Theory Class Fee' },
    { id: 3, date: '2024-06-20', amount: '$50.00', method: 'Credit Card', status: 'Paid', description: 'Initial Registration' },
    { id: 4, date: '2024-08-01', amount: '$75.00', method: 'N/A', status: 'Pending', description: 'Final Exam Fee' },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Paid':
        return 'badge bg-success';
      case 'Pending':
        return 'badge bg-warning text-dark';
      case 'Failed':
        return 'badge bg-danger';
      default:
        return 'badge bg-secondary';
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header">
        <h4 className="mb-0"><i className="bi bi-credit-card-fill me-2"></i>Payment History</h4>
      </div>
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Description</th>
                <th scope="col">Amount</th>
                <th scope="col">Method</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {paymentData.map((payment) => (
                <tr key={payment.id}>
                  <td>{payment.date}</td>
                  <td>{payment.description}</td>
                  <td>{payment.amount}</td>
                  <td>{payment.method}</td>
                  <td>
                    <span className={getStatusBadge(payment.status)}>{payment.status}</span>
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

export default ViewPaymentHistory;
