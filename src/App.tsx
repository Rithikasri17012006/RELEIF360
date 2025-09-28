import React from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import Login from './components/Auth/Login';
import VictimDashboard from './components/Dashboard/VictimDashboard';
import VolunteerDashboard from './components/Dashboard/VolunteerDashboard';
import DonorDashboard from './components/Dashboard/DonorDashboard';
import Header from './components/Layout/Header';

const AppContent: React.FC = () => {
  const { state } = useApp();

  if (!state.user || !state.currentRole) {
    return <Login />;
  }

  const renderDashboard = () => {
    switch (state.currentRole) {
      case 'victim':
        return <VictimDashboard />;
      case 'volunteer':
        return <VolunteerDashboard />;
      case 'donor':
        return <DonorDashboard />;
      default:
        return <VictimDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      {renderDashboard()}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;