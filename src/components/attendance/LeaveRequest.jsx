import React from 'react';
import { employees } from '../../data/mockData';

const LeaveRequest = ({ leave, onStatusChange }) => {
  const getEmployeeName = (id) => {
    const emp = employees.find((e) => e.id === id);
    return emp ? `${emp.firstName} ${emp.lastName}` : 'Unknown';
  };

  return (
    <div className="bg-white p-4 shadow-sm rounded-lg flex items-center justify-between">
      <div>
        <p className="text-sm font-semibold">{getEmployeeName(leave.employeeId)}</p>
        <p className="text-sm text-gray-500">{leave.startDate} to {leave.endDate}</p>
        <p className="text-sm text-gray-400 capitalize">{leave.type} • {leave.status}</p>
      </div>
      <div className="space-x-2">
        {leave.status !== 'approved' && (
          <button
            onClick={() => onStatusChange(leave.id, 'approved')}
            className="px-3 py-1 text-sm bg-green-500 text-white rounded"
          >
            Approve
          </button>
        )}
        {leave.status !== 'pending' && (
          <button
            onClick={() => onStatusChange(leave.id, 'pending')}
            className="px-3 py-1 text-sm bg-yellow-500 text-white rounded"
          >
            Set Pending
          </button>
        )}
      </div>
    </div>
  );
};

export default LeaveRequest;