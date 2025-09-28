import React, { useState } from 'react';
import { LogIn, Shield, Heart, Users } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { mockUsers } from '../../data/mockData';
import { UserRole } from '../../types';

const Login: React.FC = () => {
  const { dispatch } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [ngoId, setNgoId] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('victim');
  const [showRoleSelection, setShowRoleSelection] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [error, setError] = useState('');

  const handleInitialLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Find user by email
    const user = mockUsers.find(u => u.email === email);
    if (!user) {
      setError('User not found');
      return;
    }

    // Validate NGO credentials for volunteer role
    if (selectedRole === 'volunteer') {
      if (!ngoId || ngoId !== user.ngoId) {
        setError('Invalid NGO ID for volunteer access');
        return;
      }
    }

    // Check if user has the selected role
    if (!user.roles.includes(selectedRole)) {
      setError(`User does not have ${selectedRole} role`);
      return;
    }

    setSelectedUser(user);
    setShowRoleSelection(true);
  };

  const handleRoleSelection = (role: UserRole) => {
    if (selectedUser) {
      dispatch({
        type: 'LOGIN',
        payload: { user: selectedUser, role }
      });
    }
  };

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case 'victim': return <Shield className="w-8 h-8" />;
      case 'volunteer': return <Users className="w-8 h-8" />;
      case 'donor': return <Heart className="w-8 h-8" />;
    }
  };

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'victim': return 'bg-red-500 hover:bg-red-600';
      case 'volunteer': return 'bg-blue-500 hover:bg-blue-600';
      case 'donor': return 'bg-green-500 hover:bg-green-600';
    }
  };

  if (showRoleSelection && selectedUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="bg-indigo-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <Users className="w-10 h-10 text-indigo-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Select Your Role</h1>
            <p className="text-gray-600">Welcome back, {selectedUser.name}</p>
          </div>

          <div className="space-y-4">
            {selectedUser.roles.map((role: UserRole) => (
              <button
                key={role}
                onClick={() => handleRoleSelection(role)}
                className={`w-full ${getRoleColor(role)} text-white p-4 rounded-xl transition-colors duration-200 flex items-center justify-center space-x-3 hover:transform hover:scale-105`}
              >
                {getRoleIcon(role)}
                <span className="font-semibold capitalize">{role}</span>
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowRoleSelection(false)}
            className="w-full mt-6 text-gray-500 hover:text-gray-700 transition-colors"
          >
            ← Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="bg-red-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
            <Shield className="w-10 h-10 text-red-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">DisasterAid</h1>
          <p className="text-gray-600">AI-Powered Smart Disaster Relief Platform</p>
        </div>

        <form onSubmit={handleInitialLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value as UserRole)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="victim">Victim / Citizen</option>
              <option value="volunteer">NGO / Volunteer</option>
              <option value="donor">Donor</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>

          {selectedRole === 'volunteer' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">NGO ID</label>
              <input
                type="text"
                value={ngoId}
                onChange={(e) => setNgoId(e.target.value)}
                placeholder="Enter your NGO ID"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              />
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-3">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <LogIn className="w-5 h-5" />
            <span>Sign In</span>
          </button>
        </form>

        <div className="mt-8 p-4 bg-gray-50 rounded-xl">
          <h3 className="font-medium text-gray-900 mb-2">Demo Accounts:</h3>
          <div className="text-sm text-gray-600 space-y-1">
            <p>• Victim: john.victim@example.com</p>
            <p>• Volunteer: jane.volunteer@ngo.org (NGO001)</p>
            <p>• Donor: mike.donor@example.com</p>
            <p>• Multi-role: admin@relief.org (NGO002)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;