import React, { useState } from 'react';
import { MapPin, Layers, Info } from 'lucide-react';
import { mockResilienceData } from '../../data/mockData';

const ResilienceMap: React.FC = () => {
  const [mapView, setMapView] = useState<'resilience' | 'risk' | 'disasters'>('resilience');
  const [selectedArea, setSelectedArea] = useState<any>(null);

  const getScoreColor = (score: number) => {
    if (score >= 70) return '#059669'; // green-600
    if (score >= 50) return '#d97706'; // amber-600
    return '#dc2626'; // red-600
  };

  const getScoreLabel = (score: number) => {
    if (score >= 70) return 'Good';
    if (score >= 50) return 'Moderate';
    return 'High Risk';
  };

  return (
    <div className="bg-white rounded-lg border h-96 relative overflow-hidden">
      {/* Map Controls */}
      <div className="absolute top-4 left-4 z-10 bg-white rounded-lg shadow-md">
        <div className="flex">
          {[
            { id: 'resilience', label: 'Resilience', icon: MapPin },
            { id: 'risk', label: 'Risk Zones', icon: Layers },
            { id: 'disasters', label: 'Active', icon: Info }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setMapView(id as any)}
              className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium transition-colors ${
                mapView === id
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              } ${id === 'resilience' ? 'rounded-l-lg' : id === 'disasters' ? 'rounded-r-lg' : ''}`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Mock Map Background */}
      <div 
        className="w-full h-full bg-gradient-to-br from-blue-50 to-green-50 relative"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23e5e7eb' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      >
        {/* Resilience Data Points */}
        {mockResilienceData.map((area) => (
          <div
            key={area.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            style={{
              left: `${30 + Math.random() * 40}%`,
              top: `${30 + Math.random() * 40}%`
            }}
            onClick={() => setSelectedArea(area)}
          >
            <div
              className="w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-white font-bold text-sm transition-transform hover:scale-110"
              style={{ backgroundColor: getScoreColor(area.score) }}
            >
              {area.score}
            </div>
            <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
              {area.location}
            </div>
          </div>
        ))}

        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-md p-3">
          <h4 className="text-sm font-semibold mb-2">Resilience Score</h4>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-green-600"></div>
              <span className="text-xs">Good (70-100)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-amber-600"></div>
              <span className="text-xs">Moderate (50-69)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-600"></div>
              <span className="text-xs">High Risk (0-49)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Area Details Modal */}
      {selectedArea && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-sm w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">{selectedArea.location}</h3>
              <button
                onClick={() => setSelectedArea(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Resilience Score:</span>
                <div className="flex items-center space-x-2">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: getScoreColor(selectedArea.score) }}
                  ></div>
                  <span className="font-semibold">{selectedArea.score}/100</span>
                  <span className="text-sm text-gray-500">({getScoreLabel(selectedArea.score)})</span>
                </div>
              </div>
              
              <div>
                <span className="text-gray-600 block mb-2">Risk Factors:</span>
                <div className="space-y-1">
                  {selectedArea.riskFactors.map((factor: string, index: number) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span className="text-sm capitalize">{factor.replace('-', ' ')}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="text-xs text-gray-500">
                Last Updated: {new Date(selectedArea.lastUpdated).toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResilienceMap;