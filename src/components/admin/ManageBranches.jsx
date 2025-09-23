import React from 'react';
import CrudManager from './CrudManager';

const ManageBranches = () => {
  const branchColumns = ['ID', 'Branch Name', 'Address', 'Contact Number'];

  const branchData = [
    { id: 1, branch_name: 'Colombo Main', address: '123 Galle Road, Colombo 3', contact_number: '011-222-3333' },
    { id: 2, branch_name: 'Kandy City', address: '456 Temple Street, Kandy', contact_number: '081-444-5555' },
    { id: 3, branch_name: 'Galle Fort', address: '789 Fort Road, Galle', contact_number: '091-666-7777' },
  ];

  const branchFormFields = [
    { label: 'Branch Name', name: 'branchName', type: 'text' },
    { label: 'Address', name: 'address', type: 'text' },
    { label: 'Contact Number', name: 'contactNumber', type: 'tel' },
  ];

  return (
    <CrudManager
      title="Manage Branches"
      icon="bi-geo-alt-fill"
      columns={branchColumns}
      data={branchData}
      formFields={branchFormFields}
    />
  );
};

export default ManageBranches;
