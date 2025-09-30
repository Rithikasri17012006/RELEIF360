import React, { useState } from 'react';
import { Heart, TrendingUp, MapPin, Clock, DollarSign, FileText, Download } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { Phone } from "lucide-react";
import DonorDialerDashboard from '../DialerDashboard'

import DonationModal from '../Donation/DonationModal';

const DonorDashboard: React.FC = () => {
  const { state } = useApp();
  const [activeTab, setActiveTab] = useState<'disasters' | 'donations' | 'impact' | 'dialer'>('disasters');

  const [selectedDisaster, setSelectedDisaster] = useState<any>(null);
  const [showDonationModal, setShowDonationModal] = useState(false);

  const userDonations = state.donations.filter(d => d.donorId === state.user?.id);
  const totalDonated = userDonations.reduce((sum, d) => sum + d.amount, 0);
  const activeDonations = userDonations.filter(d => d.status === 'allocated' || d.status === 'used');

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case 'before': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'during': return 'bg-red-100 text-red-800 border-red-200';
      case 'after': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'used': return 'text-green-600';
      case 'allocated': return 'text-blue-600';
      case 'pending': return 'text-yellow-600';
      default: return 'text-gray-600';
    }
  };

  const handleDonate = (disaster: any) => {
    setSelectedDisaster(disaster);
    setShowDonationModal(true);
  };
const handleExportReport = () => {
  // Filter donations for the current donor
  const data = state.donations
    .filter(d => d.donorId === state.user?.id)
    .map(d => ({
      Amount: d.amount,
      Purpose: d.purpose,
      Status: d.status,
      Date: new Date(d.timestamp).toLocaleString(),
      BlockchainHash: d.blockchainHash
    }));

  if (data.length === 0) {
    alert("No donations to export!");
    return;
  }

  // Convert data to CSV format
  const csvContent = [
    Object.keys(data[0]).join(","), // Header
    ...data.map(row => Object.values(row).join(","))
  ].join("\n");

  // Create a blob and trigger download
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "donor_report.csv";
  link.click();
};

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Donor Dashboard</h1>
              <p className="text-gray-600">Welcome back, {state.user?.name}</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-green-100 px-4 py-2 rounded-full">
                <span className="text-green-800 font-semibold">Total Donated: ₹{totalDonated}</span>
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
                <p className="text-gray-600 text-sm">Total Donated</p>
                <p className="text-2xl font-bold text-gray-900">₹{totalDonated}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <Heart className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Active Donations</p>
                <p className="text-2xl font-bold text-gray-900">{activeDonations.length}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">People Helped</p>
                <p className="text-2xl font-bold text-gray-900">
                  {userDonations.filter(d => d.impact).length * 10}
                </p>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <MapPin className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Transparency Score</p>
                <p className="text-2xl font-bold text-gray-900">98%</p>
              </div>
              <div className="bg-indigo-100 p-3 rounded-full">
                <FileText className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="bg-white rounded-t-xl border-b">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'disasters', label: 'Active Disasters', icon: MapPin },
              { id: 'donations', label: 'My Donations', icon: Heart },
              { id: 'impact', label: 'Impact Reports', icon: TrendingUp },
              { id: 'dialer', label: 'Dialer Mode', icon: Phone } 

            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as any)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === id
                    ? 'border-green-500 text-green-600'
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
          {activeTab === 'disasters' && (
            <div className="p-6">
              <div className="space-y-6">
                {state.disasters.map(disaster => (
                  <div key={disaster.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{disaster.name}</h3>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getPhaseColor(disaster.phase)}`}>
                            {disaster.phase.toUpperCase()}
                          </span>
                          <span className="text-sm text-gray-500">Risk: {disaster.riskLevel}%</span>
                        </div>
                        <p className="text-gray-600 mb-4">{disaster.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{disaster.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>Started: {new Date(disaster.startDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDonate(disaster)}
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
                      >
                        <Heart className="w-4 h-4" />
                        <span>Donate</span>
                      </button>
                    </div>

                    {/* Suggested donations based on phase */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 mb-3">Suggested Micro-Donations:</h4>
                      <div className="grid md:grid-cols-3 gap-3">
                        {disaster.phase === 'before' && (
                          <>
                            <div className="bg-white p-3 rounded border text-center">
                              <p className="font-medium">₹200</p>
                              <p className="text-sm text-gray-600">Emergency Kit</p>
                            </div>
                            <div className="bg-white p-3 rounded border text-center">
                              <p className="font-medium">₹100</p>
                              <p className="text-sm text-gray-600">Shelter Strengthening</p>
                            </div>
                            <div className="bg-white p-3 rounded border text-center">
                              <p className="font-medium">₹50</p>
                              <p className="text-sm text-gray-600">Alert System</p>
                            </div>
                          </>
                        )}
                        {disaster.phase === 'during' && (
                          <>
                            <div className="bg-white p-3 rounded border text-center">
                              <p className="font-medium">₹300</p>
                              <p className="text-sm text-gray-600">Emergency Food</p>
                            </div>
                            <div className="bg-white p-3 rounded border text-center">
                              <p className="font-medium">₹150</p>
                              <p className="text-sm text-gray-600">Medical Supplies</p>
                            </div>
                            <div className="bg-white p-3 rounded border text-center">
                              <p className="font-medium">₹100</p>
                              <p className="text-sm text-gray-600">Rescue Equipment</p>
                            </div>
                          </>
                        )}
                        {disaster.phase === 'after' && (
                          <>
                            <div className="bg-white p-3 rounded border text-center">
                              <p className="font-medium">₹500</p>
                              <p className="text-sm text-gray-600">Home Reconstruction</p>
                            </div>
                            <div className="bg-white p-3 rounded border text-center">
                              <p className="font-medium">₹250</p>
                              <p className="text-sm text-gray-600">School Rebuilding</p>
                            </div>
                            <div className="bg-white p-3 rounded border text-center">
                              <p className="font-medium">₹150</p>
                              <p className="text-sm text-gray-600">Water System Repair</p>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'donations' && (
            <div className="p-6">
              <div className="space-y-6">
                {userDonations.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Heart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <h3 className="text-lg font-medium mb-2">No donations yet</h3>
                    <p>Your donation history and blockchain tracking will appear here.</p>
                  </div>
                ) : (
                  userDonations.map(donation => (
                    <div key={donation.id} className="border rounded-lg p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-gray-900">₹{donation.amount}</h3>
                            <span className="text-gray-500">•</span>
                            <span className="text-gray-700">{donation.purpose}</span>
                            <span className={`font-medium ${getStatusColor(donation.status)}`}>
                              {donation.status.toUpperCase()}
                            </span>
                          </div>
                          <div className="space-y-2 text-sm text-gray-600">
                            <div className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>{new Date(donation.timestamp).toLocaleString()}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <FileText className="w-4 h-4" />
                              <span>Blockchain Hash: {donation.blockchainHash.slice(0, 20)}...</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500 mb-2">Status</div>
                          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                            donation.status === 'used' ? 'bg-green-100 text-green-800' :
                            donation.status === 'allocated' ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {donation.status}
                          </div>
                        </div>
                      </div>

                      {donation.impact && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                          <h4 className="font-medium text-green-900 mb-2">Impact Achieved</h4>
                          <p className="text-green-800">{donation.impact}</p>
                        </div>
                      )}

                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Transparency Level:</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div className="bg-green-500 h-2 rounded-full w-full"></div>
                            </div>
                            <span className="text-sm font-medium text-green-600">100%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'impact' && (
            <div className="p-6">
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-green-900 mb-4">Lives Impacted</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-green-800">People Fed:</span>
                        <span className="font-bold text-green-900">150+</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-800">Shelters Provided:</span>
                        <span className="font-bold text-green-900">25</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-800">Medical Aid:</span>
                        <span className="font-bold text-green-900">75 people</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-blue-900 mb-4">Infrastructure Rebuilt</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-blue-800">Homes Reconstructed:</span>
                        <span className="font-bold text-blue-900">5</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-800">Schools Repaired:</span>
                        <span className="font-bold text-blue-900">2</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-800">Water Systems:</span>
                        <span className="font-bold text-blue-900">3 restored</span>
                      </div>
                    </div>
                  </div>
                </div>
    <div className="flex justify-end mb-4">
  <button
    onClick={handleExportReport}
    className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium"
  >
    <Download className="w-4 h-4 mr-2" /> Export Report
  </button>
</div>

                <div className="bg-white border rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Blockchain Transparency Ledger</h3>
                  <div className="space-y-4">
                    {userDonations.filter(d => d.status === 'used').map((donation, index) => (
                      <div key={donation.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-medium">₹{donation.amount} → {donation.purpose}</div>
                          <div className="text-sm text-gray-600">
                            Hash: {donation.blockchainHash}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 text-green-600">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm font-medium">Verified on Chain</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'dialer' && (
  <div className="p-6">
    <DonorDialerDashboard />
  </div>
)}

        </div>
      </div>

      {/* Donation Modal */}
      {showDonationModal && selectedDisaster && (
        <DonationModal
          disaster={selectedDisaster}
          onClose={() => {
            setShowDonationModal(false);
            setSelectedDisaster(null);
          }}
        />
      )}
      
    </div>
  );
};

export default DonorDashboard;