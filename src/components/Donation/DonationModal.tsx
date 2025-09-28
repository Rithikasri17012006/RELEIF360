import React, { useState } from 'react';
import { Heart, CreditCard, Shield, CheckCircle } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

interface DonationModalProps {
  disaster: any;
  onClose: () => void;
}

const DonationModal: React.FC<DonationModalProps> = ({ disaster, onClose }) => {
  const { state, dispatch } = useApp();
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [selectedPurpose, setSelectedPurpose] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const getAmountSuggestions = () => {
    switch (disaster.phase) {
      case 'before':
        return [
          { amount: 50, purpose: 'Alert System Maintenance' },
          { amount: 100, purpose: 'Shelter Strengthening' },
          { amount: 200, purpose: 'Emergency Kit Preparation' },
          { amount: 500, purpose: 'Community Training Program' }
        ];
      case 'during':
        return [
          { amount: 100, purpose: 'Rescue Equipment' },
          { amount: 150, purpose: 'Medical Supplies' },
          { amount: 300, purpose: 'Emergency Food Distribution' },
          { amount: 500, purpose: 'Shelter & Relief Materials' }
        ];
      case 'after':
        return [
          { amount: 150, purpose: 'Water System Repair' },
          { amount: 250, purpose: 'School Rebuilding' },
          { amount: 500, purpose: 'Home Reconstruction' },
          { amount: 1000, purpose: 'Infrastructure Development' }
        ];
      default:
        return [];
    }
  };

  const amountSuggestions = getAmountSuggestions();

  const handleAmountSelect = (amount: number, purpose: string) => {
    setSelectedAmount(amount);
    setSelectedPurpose(purpose);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value);
    setSelectedAmount(null);
    setSelectedPurpose('');
  };

  const handleDonate = async () => {
    const amount = selectedAmount || parseInt(customAmount);
    const purpose = selectedPurpose || 'General Disaster Relief';

    if (!amount || amount <= 0) {
      alert('Please enter a valid donation amount');
      return;
    }

    setIsProcessing(true);

    // Simulate blockchain transaction
    await new Promise(resolve => setTimeout(resolve, 3000));

    const donation = {
      id: Date.now().toString(),
      donorId: state.user?.id || '',
      donorName: state.user?.name || '',
      amount,
      purpose,
      disasterId: disaster.id,
      timestamp: new Date().toISOString(),
      status: 'allocated' as const,
      blockchainHash: `0x${Math.random().toString(16).substr(2, 40)}`
    };

    dispatch({ type: 'ADD_DONATION', payload: donation });

    // Add success notification
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        id: Date.now().toString(),
        userId: state.user?.id || '',
        type: 'donation',
        title: 'Donation Successful',
        message: `Your ₹${amount} donation for ${purpose} has been processed successfully.`,
        timestamp: new Date().toISOString(),
        read: false
      }
    });

    setIsProcessing(false);
    setIsCompleted(true);

    // Auto close after 3 seconds
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  if (isCompleted) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8 text-center">
          <div className="bg-green-100 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Donation Successful!</h2>
          <p className="text-gray-600 mb-6">
            Your donation has been processed and recorded on the blockchain. 
            You'll receive updates on how your contribution is being used.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <div className="text-sm">
              <div className="font-medium">Amount: ₹{selectedAmount || parseInt(customAmount || '0')}</div>
              <div className="text-gray-600">Purpose: {selectedPurpose || 'General Disaster Relief'}</div>
              <div className="text-gray-600 mt-2">Blockchain verification in progress...</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="text-center mb-6">
          <div className="bg-green-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
            <Heart className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Make a Donation</h2>
          <p className="text-gray-600 mt-2">{disaster.name}</p>
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${
            disaster.phase === 'before' ? 'bg-yellow-100 text-yellow-800' :
            disaster.phase === 'during' ? 'bg-red-100 text-red-800' :
            'bg-blue-100 text-blue-800'
          }`}>
            {disaster.phase.toUpperCase()} DISASTER
          </span>
        </div>

        <div className="space-y-6">
          {/* Amount Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select Donation Amount
            </label>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {amountSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleAmountSelect(suggestion.amount, suggestion.purpose)}
                  className={`p-4 rounded-lg border-2 transition-colors ${
                    selectedAmount === suggestion.amount
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-gray-200 hover:border-green-300 hover:bg-green-50'
                  }`}
                >
                  <div className="font-bold text-lg">₹{suggestion.amount}</div>
                  <div className="text-sm text-gray-600">{suggestion.purpose}</div>
                </button>
              ))}
            </div>
            
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Or enter custom amount
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
                <input
                  type="number"
                  value={customAmount}
                  onChange={(e) => handleCustomAmountChange(e.target.value)}
                  className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Enter amount"
                  min="1"
                />
              </div>
            </div>
          </div>

          {/* Purpose */}
          {(selectedAmount || customAmount) && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Purpose
              </label>
              <input
                type="text"
                value={selectedPurpose || 'General Disaster Relief'}
                onChange={(e) => setSelectedPurpose(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="What will this donation be used for?"
              />
            </div>
          )}

          {/* Blockchain Information */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Shield className="w-5 h-5 text-blue-600" />
              <h4 className="font-medium text-blue-900">Blockchain Security</h4>
            </div>
            <p className="text-blue-800 text-sm">
              Your donation will be recorded on our secure blockchain ledger, ensuring 
              complete transparency and traceability of funds usage.
            </p>
          </div>

          {/* Payment Method */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <CreditCard className="w-5 h-5 text-gray-600" />
              <h4 className="font-medium text-gray-900">Payment Method</h4>
            </div>
            <p className="text-gray-600 text-sm">
              Mock payment processing - In production, this would integrate with secure payment gateways.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              disabled={isProcessing}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleDonate}
              disabled={isProcessing || (!selectedAmount && !customAmount)}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Heart className="w-4 h-4" />
                  <span>Donate ₹{selectedAmount || customAmount || 0}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationModal;