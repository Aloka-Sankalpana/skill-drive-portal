import React from 'react';
import CrudManager from './CrudManager';

const ManageTeachers = () => {
  const teacherColumns = ['ID', 'Full Name', 'Email', 'Mobile', 'Branch'];

  const teacherData = [
    { id: 1, full_name: 'John Doe', email: 'john.doe@example.com', mobile: '123-456-7890', branch: 'Colombo' },
    { id: 2, full_name: 'Jane Smith', email: 'jane.smith@example.com', mobile: '098-765-4321', branch: 'Kandy' },
    { id: 3, full_name: 'Emily White', email: 'emily.white@example.com', mobile: '555-555-5555', branch: 'Colombo' },
  ];

  const teacherFormFields = [
    { label: 'Full Name', name: 'fullName', type: 'text' },
    { label: 'NIC', name: 'nic', type: 'text' },
    { label: 'Address', name: 'address', type: 'text' },
    { label: 'Mobile', name: 'mobile', type: 'tel' },
    { label: 'Email', name: 'email', type: 'email' },
    { label: 'Password', name: 'password', type: 'password' },
  ];

  return (
    <CrudManager
      title="Manage Teachers"
      icon="bi-person-video3"
      columns={teacherColumns}
      data={teacherData}
      formFields={teacherFormFields}
    />
  );
};

export default ManageTeachers;
