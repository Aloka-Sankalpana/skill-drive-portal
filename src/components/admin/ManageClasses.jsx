import React from 'react';
import CrudManager from './CrudManager';

const ManageClasses = () => {
  const classColumns = ['ID', 'Class Name', 'Vehicle Type', 'Fee'];

  const classData = [
    { id: 1, class_name: 'Motorcycle (A1)', vehicle_type: 'Motorcycle', fee: '$100' },
    { id: 2, class_name: 'Light Vehicle (B)', vehicle_type: 'Car/Jeep', fee: '$200' },
    { id: 3, class_name: 'Heavy Vehicle (C)', vehicle_type: 'Lorry/Bus', fee: '$350' },
  ];

  const classFormFields = [
    { label: 'Class Name', name: 'className', type: 'text' },
    { label: 'Vehicle Type', name: 'vehicleType', type: 'text' },
    { label: 'Fee', name: 'fee', type: 'number' },
  ];

  return (
    <CrudManager
      title="Manage Classes"
      icon="bi-book-half"
      columns={classColumns}
      data={classData}
      formFields={classFormFields}
    />
  );
};

export default ManageClasses;
