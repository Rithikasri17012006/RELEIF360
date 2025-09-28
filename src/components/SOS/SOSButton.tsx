import React, { useState } from 'react';
import { Phone, AlertTriangle, MapPin, Clock } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

const SOSButton: React.FC = () => {
  const { state, dispatch } = useApp();
  const [showSOSModal, setShowSOSModal] = useState(false);
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);
  const [customNeed, setCustomNeed] = useState('');
  const [urgency, setUrgency] = useState<'low' | 'medium' | 'high' | 'critical'>('high');
  const [location, setLocation] = useState('T. Nagar, Chennai'); // Mock location
  const [isSubmitting, setIsSubmitting] = useState(false);

  const predefinedNeeds = [
    'Food', 'Water', 'Medicine', 'Shelter', 'Blankets', 
    'First Aid', 'Rescue', 'Transportation', 'Communication'
  ];

  const handleNeedToggle = (need: string) => {
    setSelectedNeeds(prev => 
      prev.includes(need) 
        ? prev.filter(n => n !== need)
        : [...prev, need]
    );
  };

  const handleSOSSubmit = async () => {
    if (selectedNeeds.length === 0 && !customNeed.trim()) {
      alert('Please select at least one need or specify a custom need');
      return;
    }

    setIsSubmitting(true);

    const needs = [...selectedNeeds];
    if (customNeed.trim()) {
      needs.push(customNeed.trim());
    }

    const sosRequest = {
      id: Date.now().toString(),
      victimId: state.user?.id || '',
      victimName: state.user?.name || '',
      location,
      coordinates: [80.2341, 13.0418] as [number, number], // Mock coordinates
      needs: needs.map(n => n.toLowerCase()),
      urgency,
      status: 'pending' as const,
      timestamp: new Date().toISOString()
    };

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    dispatch({ type: 'ADD_SOS_REQUEST', payload: sosRequest });

    // Add notification for volunteers
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        id: Date.now().toString(),
        userId: 'all-volunteers',
        type: 'sos',
        title: 'New SOS Request',
        message: `Emergency request from ${state.user?.name} in ${location}`,
        timestamp: new Date().toISOString(),
        read: false
      }
    });

    setIsSubmitting(false);
    setShowSOSModal(false);
    setSelectedNeeds([]);
    setCustomNeed('');
    
    // Show success message
    alert('SOS request sent! Help is on the way. You will receive updates shortly.');
  };

  const getUrgencyColor = (level: string) => {
    switch (level) {
      case 'critical': return 'bg-red-600 text-white';
      case 'high': return 'bg-orange-500 text-white';
      case 'medium': return 'bg-yellow-500 text-white';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <>
      {/* SOS Button */}
      <div className="bg-white rounded-xl shadow-sm p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Emergency SOS</h2>
        <p className="text-gray-600 mb-8">
          Press the button below in case of emergency. Help will be dispatched immediately.
        </p>
        
        <button
          onClick={() => setShowSOSModal(true)}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-6 px-12 rounded-full text-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-3 mx-auto"
        >
          <Phone className="w-8 h-8" />
          <span>SEND SOS</span>
        </button>
        
        <div className="mt-6 text-sm text-gray-500">
          Emergency services will be notified immediately
        </div>
      </div>

      {/* SOS Modal */}
      {showSOSModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
            <div className="text-center mb-6">
              <div className="bg-red-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <AlertTriangle className="w-10 h-10 text-red-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Emergency SOS</h2>
              <p className="text-gray-600 mt-2">Please specify your immediate needs</p>
            </div>

            <div className="space-y-6">
              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Current Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Enter your location"
                />
              </div>

              {/* Urgency Level */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Clock className="w-4 h-4 inline mr-1" />
                  Urgency Level
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['low', 'medium', 'high', 'critical'] as const).map((level) => (
                    <button
                      key={level}
                      onClick={() => setUrgency(level)}
                      className={`px-3 py-2 rounded-lg font-medium text-sm transition-colors ${
                        urgency === level 
                          ? getUrgencyColor(level)
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {level.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Predefined Needs */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Your Immediate Needs
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {predefinedNeeds.map((need) => (
                    <button
                      key={need}
                      onClick={() => handleNeedToggle(need)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        selectedNeeds.includes(need)
                          ? 'bg-red-100 text-red-800 border-red-200 border'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-transparent'
                      }`}
                    >
                      {need}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Need */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Other Specific Need (Optional)
                </label>
                <input
                  type="text"
                  value={customNeed}
                  onChange={(e) => setCustomNeed(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Describe any other urgent need..."
                />
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowSOSModal(false)}
                  disabled={isSubmitting}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSOSSubmit}
                  disabled={isSubmitting}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Phone className="w-4 h-4" />
                      <span>Send SOS</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SOSButton;