import React, { useState } from 'react';
import { Menu, Bell, Search, AlignLeft } from 'lucide-react';
import { notifications } from '../../data/mockData';

function Header({ toggleSidebar }) {
  const [showNotifications, setShowNotifications] = useState(false);
  
  const unreadCount = notifications.filter(n => !n.read).length;
  
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-4 lg:px-6">
      {/* Left Section */}
      <div className="flex items-center">
        <button 
          className="text-gray-600 lg:hidden mr-2"
          onClick={toggleSidebar}
        >
          <AlignLeft size={20} />
        </button>
        <div className="relative hidden md:block">
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64"
          />
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>
      </div>
      
      {/* Right Section */}
      <div className="flex items-center">
        {/* Notifications */}
        <div className="relative">
          <button 
            className="flex items-center justify-center h-8 w-8 rounded-full text-gray-600 hover:bg-gray-100"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 rounded-full flex items-center justify-center text-xs text-white">
                {unreadCount}
              </span>
            )}
          </button>
          
          {/* Notification Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border py-2 z-10">
              <div className="px-4 py-2 border-b">
                <h3 className="text-sm font-semibold text-gray-800">Notifications</h3>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="px-4 py-3 text-sm text-gray-500">No notifications</div>
                ) : (
                  notifications.map(notification => (
                    <div 
                      key={notification.id} 
                      className={`px-4 py-3 border-b last:border-b-0 ${notification.read ? 'bg-white' : 'bg-blue-50'}`}
                    >
                      <div className="flex items-start">
                        <div className={`w-2 h-2 rounded-full mt-1.5 mr-2 ${
                          notification.type === 'info' ? 'bg-blue-500' :
                          notification.type === 'warning' ? 'bg-amber-500' :
                          notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
                        }`} />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-800">{notification.title}</p>
                          <p className="text-xs text-gray-500 mt-1">{notification.message}</p>
                          <p className="text-xs text-gray-400 mt-1">
                            {new Date(notification.createdAt).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="px-4 py-2 border-t">
                <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                  Mark all as read
                </button>
              </div>
            </div>
          )}
        </div>
        
        {/* User Menu */}
        <div className="ml-4 relative">
          <div className="flex items-center">
            <img 
              src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150" 
              alt="User Avatar" 
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="ml-2 text-sm font-medium text-gray-700 hidden md:inline-block">
              Jane Smith
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;