import React, { useState } from 'react';
import { AlertTriangle, MapPin, Phone, Clock, CheckCircle, Shield ,PhoneCall} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import SOSButton from '../SOS/SOSButton';
import ResilienceMap from '../Maps/ResilienceMap';
import { mockResilienceData } from '../../data/mockData';
import USSDDialer from '../USSDdailer';
const VictimDashboard: React.FC = () => {
  const { state } = useApp();


const [activeTab, setActiveTab] = useState<
  'overview' | 'sos' | 'tracking' | 'education' | 'evacuate' | 'ussd'
>('overview');


  const currentLocation = mockResilienceData[0]; // Mock current location
  const userSOSRequests = state.sosRequests.filter(sos => sos.victimId === state.user?.id);
  const activeSOSRequest = userSOSRequests.find(sos => sos.status === 'assigned' || sos.status === 'in-progress');

  const getResilienceColor = (score: number) => {
    if (score >= 70) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getResilienceBgColor = (score: number) => {
    if (score >= 70) return 'bg-green-100';
    if (score >= 50) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Victim Dashboard</h1>
              <p className="text-gray-600">Welcome back, {state.user?.name}</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className={`px-4 py-2 rounded-full ${getResilienceBgColor(currentLocation.score)}`}>
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4" />
                  <span className={`font-semibold ${getResilienceColor(currentLocation.score)}`}>
                    Resilience: {currentLocation.score}/100
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: MapPin },
              { id: 'sos', label: 'Emergency SOS', icon: Phone },
              { id: 'tracking', label: 'Help Tracking', icon: Clock },
               { id: 'education', label: 'Educational Content', icon: CheckCircle },
               { id: 'evacuate', label: 'Evacuate', icon: AlertTriangle },
               { id: 'ussd', label: 'USSD Access', icon: PhoneCall }

            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as any)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === id
                    ? 'border-red-500 text-red-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Current Location Status */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4">Current Location Status</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <div className={`p-4 rounded-lg ${getResilienceBgColor(currentLocation.score)}`}>
                    <h3 className="font-semibold">Resilience Score</h3>
                    <div className="flex items-center mt-2">
                      <div className={`text-3xl font-bold ${getResilienceColor(currentLocation.score)}`}>
                        {currentLocation.score}
                      </div>
                      <div className="text-gray-500 ml-2">/100</div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Risk Factors</h3>
                    <div className="space-y-1">
                      {currentLocation.riskFactors.map((factor, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <AlertTriangle className="w-4 h-4 text-yellow-500" />
                          <span className="text-sm text-gray-600 capitalize">{factor.replace('-', ' ')}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="md:col-span-2">
                  <ResilienceMap />
                </div>
              </div>
            </div>

            {/* Active Disasters */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4">Active Disasters in Your Area</h2>
              <div className="space-y-4">
                {state.disasters.filter(d => d.phase === 'during').map(disaster => (
                  <div key={disaster.id} className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                    <div className="flex items-center space-x-3">
                      <AlertTriangle className="w-6 h-6 text-red-600" />
                      <div>
                        <h3 className="font-semibold text-red-900">{disaster.name}</h3>
                        <p className="text-red-600 text-sm">{disaster.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-red-700 font-semibold">Risk Level: {disaster.riskLevel}%</div>
                      <div className="text-red-600 text-sm">Phase: {disaster.phase.toUpperCase()}</div>
                    </div>
                  </div>
                ))}
                 
              </div>
            </div>
          </div>
        )}

        {activeTab === 'sos' && (
          <div className="space-y-8">
            <SOSButton />
            
            {/* Recent SOS Requests */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4">Your Recent SOS Requests</h2>
              <div className="space-y-4">
                {userSOSRequests.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Phone className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>No SOS requests yet. In case of emergency, use the SOS button above.</p>
                  </div>
                ) : (
                  userSOSRequests.map(sos => (
                    <div key={sos.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className={`w-3 h-3 rounded-full ${
                            sos.status === 'completed' ? 'bg-green-500' :
                            sos.status === 'assigned' || sos.status === 'in-progress' ? 'bg-blue-500' :
                            'bg-yellow-500'
                          }`}></div>
                          <span className="font-medium capitalize">{sos.status.replace('-', ' ')}</span>
                        </div>
                        <span className="text-sm text-gray-500">
                          {new Date(sos.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="text-gray-600">
                        <p><strong>Location:</strong> {sos.location}</p>
                        <p><strong>Needs:</strong> {sos.needs.join(', ')}</p>
                        {sos.assignedVolunteerName && (
                          <p><strong>Assigned Volunteer:</strong> {sos.assignedVolunteerName}</p>
                        )}
                        {sos.eta && (
                          <p><strong>ETA:</strong> {sos.eta}</p>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tracking' && (
          <div className="space-y-8">
            {activeSOSRequest ? (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-4">Active Help Tracking</h2>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse"></div>
                      <h3 className="font-semibold text-blue-900">Help is on the way!</h3>
                    </div>
                    <div className="text-blue-700 font-semibold">ETA: {activeSOSRequest.eta}</div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-800">Volunteer:</span>
                      <span className="font-medium text-blue-900">{activeSOSRequest.assignedVolunteerName}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-blue-800">Status:</span>
                      <span className="font-medium text-blue-900 capitalize">
                        {activeSOSRequest.status.replace('-', ' ')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-blue-800">Your needs:</span>
                      <span className="font-medium text-blue-900">{activeSOSRequest.needs.join(', ')}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-blue-200">
                    <div className="flex items-center space-x-2 text-blue-700">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">Live tracking active - Volunteer location updated every 30 seconds</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-4">Help Tracking</h2>
                <div className="text-center py-12 text-gray-500">
                  <Clock className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <h3 className="text-lg font-medium mb-2">No active help request</h3>
                  <p>When you send an SOS request, you'll be able to track your assigned volunteer here.</p>
                </div>
              </div>
            )}
          </div>
        )}
       {activeTab === 'education' && (
  <div className="space-y-8">
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-2xl font-bold mb-4">Flood Preparedness Guide</h2>

      {/* Safety Tips */}
      <section>
        <h3 className="text-xl font-semibold mb-3">Tips to Stay Safe</h3>
        <ul className="list-disc pl-5 space-y-2 text-gray-700">
          {mockEducationalData.disasterTips.map((tip, idx) => (
            <li key={idx}>{tip}</li>
          ))}
        </ul>
      </section>

      {/* Interactive Checklist */}
      <section className="mt-8">
        <h3 className="text-xl font-semibold mb-3">Interactive Checklist</h3>
        <ul className="space-y-3">
          {mockEducationalData.checklist.map((item, idx) => (
            <li key={idx} className="flex items-center space-x-2">
              <input
                type="checkbox"
                id={`check-${idx}`}
                className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
              />
              <label htmlFor={`check-${idx}`} className="text-gray-700">{item}</label>
            </li>
          ))}
        </ul>
      </section>

      {/* Educational Videos */}
      <section className="mt-8">
        <h3 className="text-xl font-semibold mb-3">Educational Videos</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {mockEducationalData.videos.map((video, idx) => (
            <div key={idx} className="space-y-2">
              <p className="font-medium">{video.title}</p>
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  src={video.url}
                  title={video.title}
                  frameBorder="0"
                  allowFullScreen
                  className="w-full h-60 rounded-lg shadow"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-6 text-sm text-gray-500">
        <p><strong>Note:</strong> Always rely on official alerts and follow government advisories during floods.</p>
      </div>
    </div>
  </div>
)}
{activeTab === 'evacuate' && (
  <div className="space-y-8">
    {/* Evacuation Alert */}
    <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg flex items-center">
      <AlertTriangle className="w-6 h-6 mr-3 text-red-600" />
      <span className="font-semibold text-lg">
        ⚠️ Alert: Heavy rainfall detected in your area. Please evacuate immediately to the nearest safe shelter.
      </span>
    </div>

    {/* Shelter Grid */}
    <div className="grid md:grid-cols-3 gap-6">
      {mockShelterData.map((shelter, idx) => (
        <div
          key={idx}
          className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition"
        >
          <img
            src={shelter.image}
            alt={shelter.name}
            className="w-full h-40 object-cover"
          />
          <div className="p-4 space-y-2">
            <h3 className="text-lg font-bold text-gray-900">{shelter.name}</h3>
            <p className="text-sm text-gray-600">👥 Capacity: {shelter.capacity} people</p>
            <p className="text-sm text-gray-600">👥 Occupied: {shelter.Occupied} people</p>
            <p className="text-sm text-gray-600">📍 {shelter.address}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
)}
{activeTab === 'ussd' && (
    <div className="space-y-8">
      <USSDDialer />
    </div>
  )}


      </div>
    </div>
  );
};
const mockEducationalData = {
  disasterTips: [
    "Avoid going outdoors unless absolutely necessary.",
    "Stay away from flooded areas, open drains, and electric poles.",
    "Keep emergency contacts saved (disaster helpline, hospital, local authorities).",
    "Unplug electrical appliances if water enters the house.",
    "Boil drinking water or use purification tablets to avoid waterborne diseases.",
    "Move important belongings to higher ground.",
    "Keep dry clothes and blankets in waterproof bags."
  ],
  checklist: [
    "Store clean drinking water in bottles/containers.",
    "Keep a flashlight and extra batteries ready.",
    "Pack a waterproof bag with essentials (documents, medicines, ID, money).",
    "Charge mobile phones and power banks.",
    "Keep first-aid kit handy.",
    "Stock dry food items (biscuits, rice flakes, energy bars).",
    "Identify safe routes to the nearest shelter.",
    "Inform a relative/friend about your safety."
  ],
  videos: [
    {
      title: "How to Stay Safe During Floods",
      url: "https://www.youtube.com/embed/Lg2-8YQv7YQ"
    },
    {
      title: "Emergency Flood Preparedness Kit",
      url: "https://www.youtube.com/embed/6Rmk5ZX6NRI"
    }
  ]
};
const mockShelterData = [
  {
    name: "Bannari Amman Institute of Technology",
    capacity: 500,
    Occupied:250,
    address: "Sathyamangalam, Tamil Nadu",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1"

  },
  {
    name: "Govt Higher Secondary School",
    capacity: 300,
    Occupied:100,
    address: "Bhavani, Tamil Nadu",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b"
  },
  {
    name: "Community Hall Dormitory",
    capacity: 200,
    Occupied:100,
    address: "Erode, Tamil Nadu",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
  }
];


export default VictimDashboard;