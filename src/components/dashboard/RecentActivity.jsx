import React from 'react';
import { format } from 'date-fns';

function RecentActivity({ activities }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Recent Activity</h3>
        <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
          View All
        </button>
      </div>
      
      <div className="space-y-3">
        {activities.map((activity, index) => (
          <div 
            key={index} 
            className="flex items-start p-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className={`w-2 h-2 rounded-full mt-1.5 mr-3 ${
              activity.type === 'info' ? 'bg-blue-500' :
              activity.type === 'warning' ? 'bg-amber-500' :
              activity.type === 'success' ? 'bg-green-500' : 'bg-red-500'
            }`} />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-800">{activity.title}</p>
              <p className="text-xs text-gray-500 mt-1">{activity.message}</p>
              <p className="text-xs text-gray-400 mt-1">
                {format(new Date(activity.createdAt), 'MMM d, yyyy • h:mm a')}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      {activities.length === 0 && (
        <div className="py-8 text-center">
          <p className="text-gray-500 text-sm">No recent activity</p>
        </div>
      )}
    </div>
  );
}

export default RecentActivity;