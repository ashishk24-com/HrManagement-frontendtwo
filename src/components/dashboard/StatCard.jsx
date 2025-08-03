import React from 'react';

function StatCard({ title, value, icon, change, changeType = 'increase', bgColor = 'bg-blue-50', iconColor = 'text-blue-500' }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5 transition-all duration-200 hover:shadow-md">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <h3 className="text-2xl font-semibold mt-1 text-gray-800">{value}</h3>
          
          {change && (
            <div className="flex items-center mt-2">
              <span className={`text-xs font-medium ${
                changeType === 'increase' ? 'text-green-600' : 'text-red-600'
              }`}>
                {changeType === 'increase' ? '+' : '-'}{change}%
              </span>
              <span className="text-xs text-gray-500 ml-1">from last month</span>
            </div>
          )}
        </div>
        
        <div className={`${bgColor} p-3 rounded-lg ${iconColor}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

export default StatCard;