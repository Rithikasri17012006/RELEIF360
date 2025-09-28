import React from 'react';
import { Shield, Bell, Settings, LogOut, User } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { UserRole } from '../../types';

const Header: React.FC = () => {
  const { state, dispatch } = useApp();

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'victim': return 'bg-red-100 text-red-800';
      case 'volunteer': return 'bg-blue-100 text-blue-800';
      case 'donor': return 'bg-green-100 text-green-800';
    }
  };

  const handleRoleSwitch = (role: UserRole) => {
    dispatch({ type: 'SWITCH_ROLE', payload: role });
  };

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const unreadNotifications = state.notifications.filter(n => !n.read).length;

  if (!state.user) return null;

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-red-100 p-2 rounded-lg">
              <Shield className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">DisasterAid</h1>
              <p className="text-xs text-gray-500">Smart Relief Platform</p>
            </div>
          </div>

          {/* User Info & Controls */}
          <div className="flex items-center space-x-4">
            {/* Role Switcher */}
            {state.user.roles.length > 1 && (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Role:</span>
                <div className="flex space-x-1">
                  {state.user.roles.map((role) => (
                    <button
                      key={role}
                      onClick={() => handleRoleSwitch(role)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        state.currentRole === role
                          ? getRoleColor(role)
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Notifications */}
            <button className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors">
              <Bell className="w-5 h-5" />
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {unreadNotifications}
                </span>
              )}
            </button>

            {/* Settings */}
            <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
              <Settings className="w-5 h-5" />
            </button>

            {/* User Menu */}
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">{state.user.name}</div>
                <div className={`text-xs px-2 py-1 rounded-full ${getRoleColor(state.currentRole!)}`}>
                  {state.currentRole}
                </div>
              </div>
              <div className="relative">
                <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
                  <div className="bg-gray-100 p-2 rounded-full">
                    <User className="w-4 h-4" />
                  </div>
                </button>
              </div>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="p-2 text-gray-600 hover:text-red-600 transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;