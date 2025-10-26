export interface User {
  userId: string;
  walletAddress: string;
  fid?: string;
  totalInvested: number;
  totalYield: number;
  portfolioValue: number;
  createdAt: Date;
}

export interface Container {
  containerId: string;
  location: string;
  gradeRating: 'A' | 'B' | 'C' | 'D';
  pricePerMonth: number;
  availabilityStatus: 'available' | 'rented' | 'maintenance';
  totalShares: number;
  sharesAvailable: number;
  currentOccupancyRate: number;
  lastInspectionDate: Date;
  photos: string[];
  sensorData?: any;
  projectedYield: number;
}

export interface Investment {
  investmentId: string;
  userId: string;
  containerId: string;
  sharesOwned: number;
  amountInvested: number;
  currentValue: number;
  totalYieldEarned: number;
  purchaseDate: Date;
}

export interface Booking {
  bookingId: string;
  userId: string;
  containerId: string;
  startDate: Date;
  endDate: Date;
  totalCost: number;
  status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
  transactionHash?: string;
  createdAt: Date;
}

export interface YieldPayout {
  payoutId: string;
  investmentId: string;
  amount: number;
  payoutDate: Date;
  transactionHash?: string;
  source: 'rental' | 'guarantee';
}