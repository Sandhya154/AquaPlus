import { Report, Plumber } from './types';

export const mockPlumbers: Plumber[] = [
  {
    name: 'Rajesh Kumar',
    rating: 4.8,
    availability: 'Available Now',
    arrivalTime: '15 mins',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=100&auto=format&fit=crop&q=80'
  },
  {
    name: 'Michael Chang',
    rating: 4.9,
    availability: 'Available',
    arrivalTime: '25 mins',
    phone: '+91 91234 56789',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
  },
  {
    name: 'Sarah Stone',
    rating: 4.7,
    availability: 'Busy (Next at 11 AM)',
    arrivalTime: '45 mins',
    phone: '+91 88776 55443',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80'
  }
];

export const initialReports: Report[] = [
  {
    id: 'rep-1',
    category: 'Water Leakage',
    title: 'Major pipe burst near Central Society clubhouse',
    description: 'Water is gushing out from the main supply line. It has created a small stream, wasting valuable drinking water and flooding the walkway.',
    location: 'Greenwood Residency, Sector 4',
    date: 'Today, 09:15 AM',
    status: 'Verified',
    upvotes: 24,
    imageUrl: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=600&auto=format&fit=crop&q=80',
    hasUpvoted: false,
    
    severity: 'High',
    confidence: 98.4,
    estimatedLoss: '12 - 18 Liters / hr',
    aiRecommendation: 'Immediately shut off the zonal supply valve at Sector 4 and dispatch an emergency pipeline welder.',
    urgencyReason: 'The leak is located near the main underground riser of Sector 4. Left unattended, it threatens foundation integrity and has a high flow rate.',
    verifications: 12,
    hasVerified: false,
    timelineStep: 1, // Verified
    plumber: mockPlumbers[0],
    latitude: 35,
    longitude: 42
  },
  {
    id: 'rep-2',
    category: 'Water Logging',
    title: 'Severe water logging after rainfall',
    description: 'The stormwater drain is failing to clear the water. The street is flooded under 1 foot of water, stranding vehicles and blocking access.',
    location: '12th Cross Road, Lakeview Layout',
    date: 'Yesterday',
    status: 'AI Detected',
    upvotes: 12,
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&auto=format&fit=crop&q=80',
    hasUpvoted: false,

    severity: 'Critical',
    confidence: 96.2,
    estimatedLoss: 'N/A (Flow blockage / pool)',
    aiRecommendation: 'Clear roadside drain grills to allow pooled surface water to drain into stormwater reservoir.',
    urgencyReason: 'Severe flooding blocks local traffic access and presents high risk of vector-borne disease propagation due to stagnant water.',
    verifications: 3,
    hasVerified: false,
    timelineStep: 0, // Reported/AI Detected
    plumber: mockPlumbers[1],
    latitude: 65,
    longitude: 25
  },
  {
    id: 'rep-3',
    category: 'Blocked Drains',
    title: 'Main drainage blocked with plastic debris',
    description: 'The main drain outlet is completely choked with plastic bottles and dried leaves. Sewage water is starting to overflow onto the sidewalk.',
    location: 'Market Road, Block B',
    date: '3 days ago',
    status: 'Reported',
    upvotes: 31,
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&auto=format&fit=crop&q=80',
    hasUpvoted: false,

    severity: 'Medium',
    confidence: 91.5,
    estimatedLoss: 'N/A (Flow blockage)',
    aiRecommendation: 'Clear plastic silt and leaf blockages from the secondary outlet gate.',
    urgencyReason: 'Secondary flow channels are blocked. Minor sewage pooling on street has been observed. Immediate clearance will prevent wider system backflow.',
    verifications: 18,
    hasVerified: false,
    timelineStep: 2, // Assigned
    plumber: mockPlumbers[2],
    latitude: 48,
    longitude: 78
  },
  {
    id: 'rep-4',
    category: 'Broken Taps',
    title: 'Public drinking water fountain tap broken',
    description: 'The tap lever is snapped off, causing a steady, continuous stream of water to waste down the drain. Needs a simple washer and valve replacement.',
    location: "Children's Park, Sector 2",
    date: '4 days ago',
    status: 'Resolved',
    upvotes: 18,
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80',
    hasUpvoted: false,

    severity: 'Low',
    confidence: 99.1,
    estimatedLoss: '2 - 4 Liters / hr',
    aiRecommendation: 'Replace worn out gasket or valve core. Standard 0.5 inch valve spindle required.',
    urgencyReason: 'Wastes clean drinking water, but has low flow rate and direct drainage. Easy municipal fix.',
    verifications: 2,
    hasVerified: true,
    timelineStep: 4, // Resolved
    plumber: mockPlumbers[0],
    latitude: 20,
    longitude: 60
  }
];

export const samplePreloads = [
  {
    category: 'Water Leakage' as const,
    title: 'Leaky underground pipe joint',
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&auto=format&fit=crop&q=80',
    description: 'A constant wet spot has formed on the dry soil above the main delivery pipe, with visible bubbles.',
    location: 'East Wing Outer Wall, Society Block A',
    severity: 'High' as const,
    estimatedLoss: '8 - 12 Liters / hr',
    urgencyReason: 'Steady seepage near electric grounding pits. Prompt fixing avoids critical short-circuit risks.',
    aiRecommendation: 'De-pressurize the A-line joint, replace the heavy coupling sleeve, and re-torque flange bolts.'
  },
  {
    category: 'Broken Taps' as const,
    title: 'Dripping public faucet',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80',
    description: 'The tap does not shut off completely, wasting about 2 liters of water per hour.',
    location: 'Community Garden Fountain',
    severity: 'Low' as const,
    estimatedLoss: '1 - 2 Liters / hr',
    urgencyReason: 'Low flow drip draining directly into park flowerbed. Saves potable water but poses low threat.',
    aiRecommendation: 'Replace the damaged interior compression washer. Size: 3/8 inch flat rubber.'
  },
  {
    category: 'Water Logging' as const,
    title: 'Puddle accumulation on walkway',
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&auto=format&fit=crop&q=80',
    description: 'Uneven paving has created a deep puddle that remains for days after any rain, hosting mosquitoes.',
    location: 'Main Gate Pedestrian Pathway',
    severity: 'Medium' as const,
    estimatedLoss: 'N/A (Flooding / pool)',
    urgencyReason: 'Water stagnates on public walking paths, causing slipping hazards and attracting insect nests.',
    aiRecommendation: 'Level the paving grade and drill dynamic drainage weep holes through the concrete curb.'
  },
  {
    category: 'Blocked Drains' as const,
    title: 'Grate choked with organic waste',
    imageUrl: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=600&auto=format&fit=crop&q=80',
    description: 'Autumn leaves and twigs have formed a dense mat over the drainage grate, preventing inflow.',
    location: 'Basement Parking Ramp Entrance',
    severity: 'Critical' as const,
    estimatedLoss: 'N/A (Severe blockage)',
    urgencyReason: 'High risk of basement parking ramp flooding. Could lead to vehicle damage and elevator pit overflow.',
    aiRecommendation: 'Use a high-pressure jet to dislodge leaf sludge, then scoop the debris into bio-waste bins.'
  }
];
