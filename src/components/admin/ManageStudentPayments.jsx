import React from 'react';
import CrudManager from './CrudManager';

const ManageStudentPayments = () => {
  const paymentColumns = ['ID', 'Student', 'Amount', 'Date', 'Status'];

  const paymentData = [
    { id: 1, student: 'Alice Johnson', amount: '$50.00', date: '2024-07-20', status: 'Paid' },
    { id: 2, student: 'Bob Williams', amount: '$25.00', date: '2024-07-05', status: 'Paid' },
    { id: 3, student: 'Charlie Brown', amount: '$75.00', date: '2024-08-01', status: 'Pending' },
  ];

  const paymentFormFields = [
    { label: 'Student ID', name: 'studentId', type: 'text' },
    { label: 'Amount', name: 'amount', type: 'number' },
    { label: 'Date', name: 'date', type: 'date' },
    { label: 'Status', name: 'status', type: 'text' },
    { label: 'Description', name: 'description', type: 'text' },
  ];

  return (
    <CrudManager
      title="Manage Student Payments"
      icon="bi-cash-coin"
      columns={paymentColumns}
      data={paymentData}
      formFields={paymentFormFields}
    />
  );
};

export default ManageStudentPayments;
