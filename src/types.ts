export interface Plumber {
  name: string;
  rating: number;
  availability: string;
  arrivalTime: string;
  phone: string;
  avatar: string;
}

export interface Report {
  id: string;
  category: 'Water Leakage' | 'Broken Taps' | 'Water Logging' | 'Blocked Drains';
  title: string;
  description: string;
  location: string;
  date: string;
  status: 'Reported' | 'AI Detected' | 'Verified' | 'Resolved';
  upvotes: number;
  imageUrl: string;
  hasUpvoted?: boolean;
  
  // New workflow fields for Phase 1-5
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  confidence: number;
  estimatedLoss: string;
  aiRecommendation: string;
  urgencyReason: string;
  verifications: number;
  hasVerified?: boolean;
  timelineStep: 0 | 1 | 2 | 3 | 4; // 0: Reported, 1: Verified, 2: Assigned, 3: In Progress, 4: Resolved
  plumber?: Plumber;
  latitude: number; // For map visualization (offset percentages)
  longitude: number; // For map visualization (offset percentages)
}

export interface ReportStep {
  number: number;
  title: string;
  description: string;
  iconName: string;
}
