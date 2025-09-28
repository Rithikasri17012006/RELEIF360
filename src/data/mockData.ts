import { User, Disaster, SOSRequest, Task, Donation, ResilienceData } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'john.victim@example.com',
    name: 'John Doe',
    roles: ['victim']
  },
  {
    id: '2',
    email: 'jane.volunteer@ngo.org',
    name: 'Jane Smith',
    roles: ['volunteer'],
    ngoId: 'NGO001'
  },
  {
    id: '3',
    email: 'mike.donor@example.com',
    name: 'Mike Johnson',
    roles: ['donor']
  },
  {
    id: '4',
    email: 'admin@relief.org',
    name: 'Admin User',
    roles: ['victim', 'volunteer', 'donor'],
    ngoId: 'NGO002'
  }
];

export const mockDisasters: Disaster[] = [
  {
    id: '1',
    name: 'Chennai Floods 2024',
    type: 'Flood',
    phase: 'during',
    location: 'Chennai, Tamil Nadu',
    coordinates: [80.2707, 13.0827],
    riskLevel: 85,
    affectedAreas: ['T. Nagar', 'Velachery', 'Adyar'],
    startDate: '2024-11-15',
    description: 'Heavy rainfall causing widespread flooding in Chennai metropolitan area.'
  },
  {
    id: '2',
    name: 'Kerala Landslide Risk',
    type: 'Landslide',
    phase: 'before',
    location: 'Wayanad, Kerala',
    coordinates: [76.1320, 11.6854],
    riskLevel: 72,
    affectedAreas: ['Meppadi', 'Sulthan Bathery', 'Kalpetta'],
    startDate: '2024-12-01',
    description: 'High risk of landslides due to monsoon predictions and geological instability.'
  },
  {
    id: '3',
    name: 'Uttarakhand Earthquake Recovery',
    type: 'Earthquake',
    phase: 'after',
    location: 'Uttarakhand',
    coordinates: [79.0193, 30.0668],
    riskLevel: 45,
    affectedAreas: ['Dehradun', 'Haridwar', 'Rishikesh'],
    startDate: '2024-10-10',
    description: 'Recovery and rebuilding phase after 6.2 magnitude earthquake.'
  }
];

export const mockSOSRequests: SOSRequest[] = [
  {
    id: '1',
    victimId: '1',
    victimName: 'John Doe',
    location: 'T. Nagar, Chennai',
    coordinates: [80.2341, 13.0418],
    needs: ['food', 'water', 'medicine'],
    urgency: 'high',
    status: 'assigned',
    assignedVolunteerId: '2',
    assignedVolunteerName: 'Jane Smith',
    eta: '15 mins',
    timestamp: '2024-11-15T10:30:00Z'
  },
  {
    id: '2',
    victimId: '4',
    victimName: 'Sarah Williams',
    location: 'Velachery, Chennai',
    coordinates: [80.2200, 12.9750],
    needs: ['shelter', 'blankets'],
    urgency: 'critical',
    status: 'pending',
    timestamp: '2024-11-15T11:15:00Z'
  }
];

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Deliver Emergency Supplies',
    description: 'Deliver food packets and water to T. Nagar flood victims',
    phase: 'during',
    assignedTo: '2',
    status: 'in-progress',
    location: 'T. Nagar, Chennai',
    coordinates: [80.2341, 13.0418],
    deadline: '2024-11-15T15:00:00Z'
  },
  {
    id: '2',
    title: 'Pre-stock Emergency Kits',
    description: 'Stock emergency kits in Wayanad community centers',
    phase: 'before',
    assignedTo: '2',
    status: 'pending',
    location: 'Meppadi, Wayanad',
    coordinates: [76.1500, 11.7000],
    deadline: '2024-11-20T18:00:00Z'
  },
  {
    id: '3',
    title: 'Rebuild School Infrastructure',
    description: 'Supervise reconstruction of damaged school building',
    phase: 'after',
    assignedTo: '2',
    status: 'pending',
    location: 'Dehradun, Uttarakhand',
    coordinates: [78.0322, 30.3165],
    deadline: '2024-12-15T17:00:00Z'
  }
];

export const mockDonations: Donation[] = [
  {
    id: '1',
    donorId: '3',
    donorName: 'Mike Johnson',
    amount: 500,
    purpose: 'Emergency Food Supplies',
    disasterId: '1',
    timestamp: '2024-11-15T09:00:00Z',
    status: 'used',
    blockchainHash: '0x1234567890abcdef1234567890abcdef12345678',
    impact: '50 meals distributed to flood victims'
  },
  {
    id: '2',
    donorId: '3',
    donorName: 'Mike Johnson',
    amount: 200,
    purpose: 'Pre-disaster Kit Preparation',
    disasterId: '2',
    timestamp: '2024-11-14T14:30:00Z',
    status: 'allocated',
    blockchainHash: '0xabcdef1234567890abcdef1234567890abcdef12'
  }
];

export const mockResilienceData: ResilienceData[] = [
  {
    id: '1',
    location: 'T. Nagar, Chennai',
    coordinates: [80.2341, 13.0418],
    score: 65,
    riskFactors: ['flood-prone', 'high-density'],
    lastUpdated: '2024-11-15T08:00:00Z'
  },
  {
    id: '2',
    location: 'Velachery, Chennai',
    coordinates: [80.2200, 12.9750],
    score: 45,
    riskFactors: ['flood-prone', 'poor-drainage', 'low-elevation'],
    lastUpdated: '2024-11-15T08:00:00Z'
  },
  {
    id: '3',
    location: 'Meppadi, Wayanad',
    coordinates: [76.1500, 11.7000],
    score: 30,
    riskFactors: ['landslide-prone', 'heavy-rainfall', 'steep-terrain'],
    lastUpdated: '2024-11-14T10:00:00Z'
  }
];