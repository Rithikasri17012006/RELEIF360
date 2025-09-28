import React, { useState } from 'react';
import { Users, MapPin, Clock, CheckCircle, AlertTriangle, Upload } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

const VolunteerDashboard: React.FC = () => {
  const { state, dispatch } = useApp();
const [activeTab, setActiveTab] = useState<'tasks' | 'sos' | 'completed' | 'alerts'>('tasks');


  const volunteerTasks = state.tasks.filter(task => task.assignedTo === state.user?.id);
  const pendingTasks = volunteerTasks.filter(task => task.status === 'pending');
  const inProgressTasks = volunteerTasks.filter(task => task.status === 'in-progress');
  const completedTasks = volunteerTasks.filter(task => task.status === 'completed');

  const volunteerSOS = state.sosRequests.filter(sos => sos.assignedVolunteerId === state.user?.id);
  const pendingSOS = state.sosRequests.filter(sos => sos.status === 'pending');

  const handleTaskStatusUpdate = (taskId: string, status: 'in-progress' | 'completed') => {
    dispatch({
      type: 'UPDATE_TASK',
      payload: { id: taskId, updates: { status } }
    });
  };

  const handleSOSAccept = (sosId: string) => {
    dispatch({
      type: 'UPDATE_SOS_REQUEST',
      payload: {
        id: sosId,
        updates: {
          status: 'assigned',
          assignedVolunteerId: state.user?.id,
          assignedVolunteerName: state.user?.name,
          eta: '15 mins'
        }
      }
    });
  };

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case 'before': return 'bg-yellow-100 text-yellow-800';
      case 'during': return 'bg-red-100 text-red-800';
      case 'after': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Volunteer Dashboard</h1>
              <p className="text-gray-600">Welcome back, {state.user?.name}</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-blue-100 px-4 py-2 rounded-full">
                <span className="text-blue-800 font-semibold">NGO: {state.user?.ngoId}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Pending Tasks</p>
                <p className="text-2xl font-bold text-gray-900">{pendingTasks.length}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-full">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">In Progress</p>
                <p className="text-2xl font-bold text-gray-900">{inProgressTasks.length}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Completed</p>
                <p className="text-2xl font-bold text-gray-900">{completedTasks.length}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">SOS Alerts</p>
                <p className="text-2xl font-bold text-gray-900">{pendingSOS.length}</p>
              </div>
              <div className="bg-red-100 p-3 rounded-full">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="bg-white rounded-t-xl border-b">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'tasks', label: 'Assigned Tasks', icon: Users },
              { id: 'sos', label: 'SOS Alerts', icon: AlertTriangle },
              { id: 'completed', label: 'Completed Work', icon: CheckCircle },
                  { id: 'alerts', label: 'Disaster Alerts', icon: Clock } 
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as any)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="bg-white rounded-b-xl shadow-sm">
          {activeTab === 'tasks' && (
            <div className="p-6">
              <div className="space-y-6">
                {volunteerTasks.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <h3 className="text-lg font-medium mb-2">No tasks assigned</h3>
                    <p>New tasks will appear here based on current disaster phases.</p>
                  </div>
                ) : (
                  volunteerTasks
                    .filter(task => task.status !== 'completed')
                    .map(task => (
                      <div key={task.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPhaseColor(task.phase)}`}>
                                {task.phase.toUpperCase()}
                              </span>
                            </div>
                            <p className="text-gray-600 mb-4">{task.description}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <div className="flex items-center space-x-1">
                                <MapPin className="w-4 h-4" />
                                <span>{task.location}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Clock className="w-4 h-4" />
                                <span>Due: {new Date(task.deadline).toLocaleDateString()}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            {task.status === 'pending' && (
                              <button
                                onClick={() => handleTaskStatusUpdate(task.id, 'in-progress')}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                              >
                                Start Task
                              </button>
                            )}
                            {task.status === 'in-progress' && (
                              <button
                                onClick={() => handleTaskStatusUpdate(task.id, 'completed')}
                                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
                              >
                                <CheckCircle className="w-4 h-4" />
                                <span>Complete</span>
                              </button>
                            )}
                          </div>
                        </div>
                        
                        <div className={`px-3 py-2 rounded-lg text-sm font-medium ${
                          task.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          task.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          Status: {task.status.replace('-', ' ').toUpperCase()}
                        </div>
                      </div>
                    ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'sos' && (
            <div className="p-6">
              <div className="space-y-6">
                {pendingSOS.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <AlertTriangle className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <h3 className="text-lg font-medium mb-2">No active SOS alerts</h3>
                    <p>Emergency SOS requests will appear here for immediate response.</p>
                  </div>
                ) : (
                  pendingSOS.map(sos => (
                    <div key={sos.id} className={`border-2 rounded-lg p-6 ${getUrgencyColor(sos.urgency)}`}>
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center space-x-3 mb-2">
                            <AlertTriangle className="w-6 h-6 text-red-600" />
                            <h3 className="text-lg font-semibold text-gray-900">Emergency SOS Request</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getUrgencyColor(sos.urgency)}`}>
                              {sos.urgency.toUpperCase()}
                            </span>
                          </div>
                          <div className="space-y-2 text-gray-700">
                            <p><strong>Victim:</strong> {sos.victimName}</p>
                            <p><strong>Location:</strong> {sos.location}</p>
                            <p><strong>Needs:</strong> {sos.needs.join(', ')}</p>
                            <p><strong>Time:</strong> {new Date(sos.timestamp).toLocaleString()}</p>
                          </div>
                        </div>
                        {sos.status === 'pending' && (
                          <button
                            onClick={() => handleSOSAccept(sos.id)}
                            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                          >
                            Accept & Respond
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'completed' && (
            <div className="p-6">
              <div className="space-y-6">
                {completedTasks.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <CheckCircle className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <h3 className="text-lg font-medium mb-2">No completed tasks yet</h3>
                    <p>Completed tasks and proof uploads will appear here.</p>
                  </div>
                ) : (
                  completedTasks.map(task => (
                    <div key={task.id} className="border rounded-lg p-6 bg-green-50 border-green-200">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center space-x-3 mb-2">
                            <CheckCircle className="w-6 h-6 text-green-600" />
                            <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPhaseColor(task.phase)}`}>
                              {task.phase.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-gray-600 mb-4">{task.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center space-x-1">
                              <MapPin className="w-4 h-4" />
                              <span>{task.location}</span>
                            </div>
                            <div className="text-green-600 font-medium">
                              ✓ Completed
                            </div>
                          </div>
                        </div>
                        <button className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors">
                          <Upload className="w-4 h-4" />
                          <span>Upload Proof</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
          {activeTab === 'alerts' && (
  <div className="p-6 space-y-6">
    {mockDisasterAlerts.map(alert => (
      <div
        key={alert.id}
        className="flex items-center justify-between border rounded-lg p-6 bg-white shadow-sm hover:shadow-md transition"
      >
      
        {/* Disaster Type & Severity */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mr-0">{alert.type}</h3>
          <p className="text-sm text-gray-600">{alert.location}</p>
        </div>

        <div className="flex items-center space-x-6">
          <div className="text-sm">
            <p className="font-medium">Severity</p>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              alert.severity === 'Critical' ? 'bg-red-100 text-red-700' :
              alert.severity === 'High' ? 'bg-orange-100 text-orange-700' :
              alert.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
              'bg-green-100 text-green-700'
            }`}>
              {alert.severity}
            </span>
          </div>
          <div className="text-sm">
            <p className="font-medium">Population at Risk</p>
            <span className="text-lg font-bold text-gray-900">{alert.people}</span>
          </div>
        </div>
      </div>
    ))}
  </div>
)}

        </div>
      </div>
    </div>
  );
};
const mockDisasterAlerts = [
  {
    id: '1',
    type: 'Flood',
    severity: 'High',
    people: 1200,
    location: 'Ward 12, Chennai'
  },
  {
    id: '2',
    type: 'Cyclone',
    severity: 'Critical',
    people: 3500,
    location: 'Coastal Area, Cuddalore'
  },
  {
    id: '3',
    type: 'Heatwave',
    severity: 'Medium',
    people: 800,
    location: 'Madurai City'
  }
];

export default VolunteerDashboard;