import { Container, Investment, YieldPayout } from '../types';

export const mockContainers: Container[] = [
  {
    containerId: '1',
    location: 'Austin, TX',
    gradeRating: 'A',
    pricePerMonth: 380,
    availabilityStatus: 'available',
    totalShares: 1000,
    sharesAvailable: 750,
    currentOccupancyRate: 85,
    lastInspectionDate: new Date('2024-01-15'),
    photos: ['/container1.jpg'],
    projectedYield: 12.5
  },
  {
    containerId: '2',
    location: 'Dallas, TX',
    gradeRating: 'B',
    pricePerMonth: 290,
    availabilityStatus: 'rented',
    totalShares: 1000,
    sharesAvailable: 200,
    currentOccupancyRate: 95,
    lastInspectionDate: new Date('2024-01-10'),
    photos: ['/container2.jpg'],
    projectedYield: 9.8
  },
  {
    containerId: '3',
    location: 'Houston, TX',
    gradeRating: 'A',
    pricePerMonth: 420,
    availabilityStatus: 'available',
    totalShares: 1000,
    sharesAvailable: 600,
    currentOccupancyRate: 78,
    lastInspectionDate: new Date('2024-01-20'),
    photos: ['/container3.jpg'],
    projectedYield: 11.2
  },
  {
    containerId: '4',
    location: 'San Antonio, TX',
    gradeRating: 'C',
    pricePerMonth: 220,
    availabilityStatus: 'available',
    totalShares: 1000,
    sharesAvailable: 900,
    currentOccupancyRate: 60,
    lastInspectionDate: new Date('2024-01-08'),
    photos: ['/container4.jpg'],
    projectedYield: 7.5
  }
];

export const mockInvestments: Investment[] = [
  {
    investmentId: '1',
    userId: 'user1',
    containerId: '1',
    sharesOwned: 250,
    amountInvested: 1000,
    currentValue: 1080,
    totalYieldEarned: 127.50,
    purchaseDate: new Date('2023-10-15')
  },
  {
    investmentId: '2',
    userId: 'user1',
    containerId: '2',
    sharesOwned: 100,
    amountInvested: 400,
    currentValue: 425,
    totalYieldEarned: 48.20,
    purchaseDate: new Date('2023-11-20')
  }
];

export const mockYieldHistory: YieldPayout[] = [
  { payoutId: '1', investmentId: '1', amount: 8.75, payoutDate: new Date('2024-01-01'), source: 'rental' },
  { payoutId: '2', investmentId: '1', amount: 9.20, payoutDate: new Date('2024-02-01'), source: 'rental' },
  { payoutId: '3', investmentId: '1', amount: 8.90, payoutDate: new Date('2024-03-01'), source: 'rental' },
  { payoutId: '4', investmentId: '2', amount: 3.50, payoutDate: new Date('2024-01-01'), source: 'rental' },
  { payoutId: '5', investmentId: '2', amount: 3.85, payoutDate: new Date('2024-02-01'), source: 'rental' },
  { payoutId: '6', investmentId: '2', amount: 3.70, payoutDate: new Date('2024-03-01'), source: 'rental' },
];

export const mockSocialActivity = [
  {
    id: '1',
    user: 'Alice',
    action: 'earned',
    amount: 45.50,
    timeAgo: '2 hours ago',
    type: 'yield'
  },
  {
    id: '2',
    user: 'Bob',
    action: 'invested',
    amount: 300,
    timeAgo: '4 hours ago',
    type: 'investment'
  },
  {
    id: '3',
    user: 'Charlie',
    action: 'booked',
    container: 'Container #3421',
    timeAgo: '6 hours ago',
    type: 'booking'
  }
];