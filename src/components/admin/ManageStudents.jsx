import React from 'react';
import CrudManager from './CrudManager';

const ManageStudents = () => {
  const studentColumns = ['ID', 'Full Name', 'Email', 'Mobile', 'Branch', 'Teacher'];

  const studentData = [
    { id: 1, full_name: 'Alice Johnson', email: 'alice@example.com', mobile: '111-222-3333', branch: 'Colombo', teacher: 'John Doe' },
    { id: 2, full_name: 'Bob Williams', email: 'bob@example.com', mobile: '444-555-6666', branch: 'Kandy', teacher: 'Jane Smith' },
    { id: 3, full_name: 'Charlie Brown', email: 'charlie@example.com', mobile: '777-888-9999', branch: 'Colombo', teacher: 'John Doe' },
  ];

  const studentFormFields = [
    { label: 'Full Name', name: 'fullName', type: 'text' },
    { label: 'NIC', name: 'nic', type: 'text' },
    { label: 'Address', name: 'address', type: 'text' },
    { label: 'Mobile', name: 'mobile', type: 'tel' },
    { label: 'Email', name: 'email', type: 'email' },
    { label: 'Password', name: 'password', type: 'password' },
  ];

  return (
    <CrudManager
      title="Manage Students"
      icon="bi-people-fill"
      columns={studentColumns}
      data={studentData}
      formFields={studentFormFields}
    />
  );
};

export default ManageStudents;
