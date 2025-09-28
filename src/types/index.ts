// Core Types
export interface User {
  id: string;
  email: string;
  name: string;
  roles: UserRole[];
  currentRole?: UserRole;
  ngoId?: string;
}

export type UserRole = 'victim' | 'volunteer' | 'donor';

export type DisasterPhase = 'before' | 'during' | 'after';

export interface Disaster {
  id: string;
  name: string;
  type: string;
  phase: DisasterPhase;
  location: string;
  coordinates: [number, number];
  riskLevel: number;
  affectedAreas: string[];
  startDate: string;
  description: string;
}

export interface SOSRequest {
  id: string;
  victimId: string;
  victimName: string;
  location: string;
  coordinates: [number, number];
  needs: string[];
  urgency: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'assigned' | 'in-progress' | 'completed';
  assignedVolunteerId?: string;
  assignedVolunteerName?: string;
  eta?: string;
  timestamp: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  phase: DisasterPhase;
  assignedTo: string;
  status: 'pending' | 'in-progress' | 'completed';
  location: string;
  coordinates: [number, number];
  deadline: string;
  proof?: string[];
}

export interface Donation {
  id: string;
  donorId: string;
  donorName: string;
  amount: number;
  purpose: string;
  disasterId: string;
  timestamp: string;
  status: 'pending' | 'allocated' | 'used';
  blockchainHash: string;
  impact?: string;
}

export interface ResilienceData {
  id: string;
  location: string;
  coordinates: [number, number];
  score: number;
  riskFactors: string[];
  lastUpdated: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'sos' | 'assignment' | 'donation' | 'alert';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}