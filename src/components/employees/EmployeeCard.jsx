import React from 'react';
import { Mail, Phone, Calendar, User, Trash2, Pencil } from 'lucide-react';

function EmployeeCard({ employee, onEdit, onDelete }) {
  const statusColors = {
    active: 'bg-green-100 text-green-800',
    on_leave: 'bg-amber-100 text-amber-800',
    terminated: 'bg-red-100 text-red-800',
  };

  // Properly handle base64 image from backend
  const avatarUrl = employee.image
    ? `data:image/jpeg;base64,${employee.image}`
    : 'https://i.pravatar.cc/150?img=3';

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden transition-transform duration-200 hover:shadow-md">
      {/* Top Section */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 py-4 px-5">
        <div className="flex items-center">
          <img
            src={avatarUrl}
            alt={`${employee.firstName} ${employee.lastName}`}
            className="w-16 h-16 rounded-full border-2 border-white object-cover"
          />
          <div className="ml-4">
            <h3 className="text-white font-semibold text-lg">
              {employee.firstName} {employee.lastName}
            </h3>
            <p className="text-blue-100 text-sm">{employee.department}</p>
            <div className="flex items-center mt-1">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  statusColors[employee.status] || 'bg-gray-100 text-gray-800'
                }`}
              >
                {employee.status === 'active'
                  ? 'Active'
                  : employee.status === 'on_leave'
                  ? 'On Leave'
                  : 'Terminated'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="p-5 space-y-3 text-sm text-gray-600">
        <div className="flex items-center">
          <Mail size={16} className="text-gray-400 mr-3" />
          <span>{employee.email}</span>
        </div>
        <div className="flex items-center">
          <Phone size={16} className="text-gray-400 mr-3" />
          <span>{employee.mobileNumber}</span>
        </div>
        <div className="flex items-center">
          <Calendar size={16} className="text-gray-400 mr-3" />
          <span>Joined {employee.joiningDate || 'N/A'}</span>
        </div>
        <div className="flex items-center">
          <User size={16} className="text-gray-400 mr-3" />
          <span>{employee.department}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="px-5 py-3 bg-gray-50 border-t flex justify-between">
        <button
          onClick={() => onEdit && onEdit(employee)}
          className="flex items-center text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          <Pencil size={16} className="mr-1" /> Edit
        </button>
        <button
          onClick={() => onDelete && onDelete(employee.id)}
          className="flex items-center text-sm text-red-600 hover:text-red-800 font-medium"
        >
          <Trash2 size={16} className="mr-1" /> Delete
        </button>
      </div>
    </div>
  );
}

export default EmployeeCard;
