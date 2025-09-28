import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { User, UserRole, SOSRequest, Task, Donation, Notification, Disaster } from '../types';
import { mockUsers, mockDisasters, mockSOSRequests, mockTasks, mockDonations } from '../data/mockData';

interface AppState {
  user: User | null;
  currentRole: UserRole | null;
  disasters: Disaster[];
  sosRequests: SOSRequest[];
  tasks: Task[];
  donations: Donation[];
  notifications: Notification[];
}

type AppAction =
  | { type: 'LOGIN'; payload: { user: User; role: UserRole } }
  | { type: 'LOGOUT' }
  | { type: 'SWITCH_ROLE'; payload: UserRole }
  | { type: 'ADD_SOS_REQUEST'; payload: SOSRequest }
  | { type: 'UPDATE_SOS_REQUEST'; payload: { id: string; updates: Partial<SOSRequest> } }
  | { type: 'UPDATE_TASK'; payload: { id: string; updates: Partial<Task> } }
  | { type: 'ADD_DONATION'; payload: Donation }
  | { type: 'ADD_NOTIFICATION'; payload: Notification }
  | { type: 'MARK_NOTIFICATION_READ'; payload: string };

const initialState: AppState = {
  user: null,
  currentRole: null,
  disasters: mockDisasters,
  sosRequests: mockSOSRequests,
  tasks: mockTasks,
  donations: mockDonations,
  notifications: []
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload.user,
        currentRole: action.payload.role
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        currentRole: null
      };
    case 'SWITCH_ROLE':
      return {
        ...state,
        currentRole: action.payload
      };
    case 'ADD_SOS_REQUEST':
      return {
        ...state,
        sosRequests: [action.payload, ...state.sosRequests]
      };
    case 'UPDATE_SOS_REQUEST':
      return {
        ...state,
        sosRequests: state.sosRequests.map(sos =>
          sos.id === action.payload.id ? { ...sos, ...action.payload.updates } : sos
        )
      };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? { ...task, ...action.payload.updates } : task
        )
      };
    case 'ADD_DONATION':
      return {
        ...state,
        donations: [action.payload, ...state.donations]
      };
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [action.payload, ...state.notifications]
      };
    case 'MARK_NOTIFICATION_READ':
      return {
        ...state,
        notifications: state.notifications.map(notif =>
          notif.id === action.payload ? { ...notif, read: true } : notif
        )
      };
    default:
      return state;
  }
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};