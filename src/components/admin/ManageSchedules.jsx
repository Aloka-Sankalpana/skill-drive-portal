import React from 'react';
import CrudManager from './CrudManager';

const ManageSchedules = () => {
  const scheduleColumns = ['ID', 'Date', 'Time', 'Student', 'Teacher', 'Status'];

  const scheduleData = [
    { id: 1, date: '2024-08-10', time: '10:00 AM', student: 'Alice Johnson', teacher: 'John Doe', status: 'Booked' },
    { id: 2, date: '2024-08-11', time: '02:00 PM', student: 'Charlie Brown', teacher: 'Jane Smith', status: 'Booked' },
    { id: 3, date: '2024-08-12', time: '11:00 AM', student: 'N/A', teacher: 'John Doe', status: 'Available' },
  ];

  const scheduleFormFields = [
    { label: 'Date', name: 'date', type: 'date' },
    { label: 'Time', name: 'time', type: 'time' },
    // In a real app, these would be dropdowns populated from the database
    { label: 'Student ID', name: 'studentId', type: 'text' },
    { label: 'Teacher ID', name: 'teacherId', type: 'text' },
    { label: 'Status', name: 'status', type: 'text' },
  ];

  return (
    <CrudManager
      title="Manage Schedules"
      icon="bi-calendar-plus-fill"
      columns={scheduleColumns}
      data={scheduleData}
      formFields={scheduleFormFields}
    />
  );
};

export default ManageSchedules;
