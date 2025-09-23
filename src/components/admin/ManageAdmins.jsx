import React from 'react';
import CrudManager from './CrudManager';

const ManageAdmins = () => {
  const adminColumns = ['ID', 'Username', 'Email', 'Role'];

  const adminData = [
    { id: 1, username: 'superadmin', email: 'super@example.com', role: 'Super Admin' },
    { id: 2, username: 'branch.manager.colombo', email: 'manager.colombo@example.com', role: 'Branch Admin' },
  ];

  const adminFormFields = [
    { label: 'Username', name: 'username', type: 'text' },
    { label: 'Email', name: 'email', type: 'email' },
    { label: 'Password', name: 'password', type: 'password' },
    // In a real app, this would be a dropdown/select
    { label: 'Role', name: 'role', type: 'text' },
  ];

  return (
    <CrudManager
      title="Manage Admins"
      icon="bi-person-workspace"
      columns={adminColumns}
      data={adminData}
      formFields={adminFormFields}
    />
  );
};

export default ManageAdmins;
