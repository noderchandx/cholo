export type UserRole = 'passenger' | 'driver' | 'owner' | 'admin';

export type UserStatus = 'pending' | 'approved' | 'rejected' | 'suspended';

export type VehicleType = 'easybike' | 'autorickshaw' | 'toto';

export interface User {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  unionId: string;
  village: string;
  photoUrl: string;
  nidNumber: string;
  nidFrontUrl: string;
  nidBackUrl: string;
  registeredAt: string;
  approvedAt?: string;
  rating?: number;
  walletBalance: number;
  vehicleId?: string; // For drivers or owners
}

export interface Vehicle {
  id: string;
  plateNumber: string; // e.g. "রংপুর-হ-১১-২০৪৩"
  type: VehicleType;
  ownerId: string;
  driverId?: string;
  batteryStatus: number; // percentage
  status: 'active' | 'maintenance' | 'inactive';
  capacity: number; // passenger capacity (e.g. 5 for Easybike)
  modelYear: string;
}

export type RideStatus = 
  | 'requested' 
  | 'accepted' 
  | 'arrived' 
  | 'in_progress' 
  | 'completed' 
  | 'cancelled';

export type SeatBookingType = 'single' | 'reserved' | 'shared';

export interface RideRequest {
  id: string;
  passengerId: string;
  passengerName: string;
  passengerPhone: string;
  driverId?: string;
  driverName?: string;
  driverPhone?: string;
  driverPhoto?: string;
  vehiclePlate?: string;
  pickupUnion: string;
  pickupVillage: string;
  pickupStand: string;
  dropoffUnion: string;
  dropoffVillage: string;
  dropoffStand: string;
  vehicleType: VehicleType;
  bookingType: SeatBookingType;
  passengerCount: number;
  distanceKm: number;
  fareAmount: number;
  paymentMethod: 'cash' | 'bkash' | 'nagad' | 'wallet';
  paymentStatus: 'pending' | 'paid';
  status: RideStatus;
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  rating?: number;
  feedback?: string;
  currentLat?: number;
  currentLng?: number;
}

export interface FareRule {
  id: string;
  fromUnion: string;
  fromStand: string;
  toUnion: string;
  toStand: string;
  baseFareSingle: number;
  baseFareReserve: number;
  distanceKm: number;
}

export interface UnionArea {
  id: string;
  name: string; // e.g., "১নং সোনাকান্দা ইউনিয়ন"
  upazila: string;
  stands: string[];
  villages: string[];
}

export interface Complaint {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  againstType: 'driver' | 'passenger' | 'system';
  againstId?: string;
  againstName?: string;
  title: string;
  description: string;
  status: 'open' | 'investigating' | 'resolved';
  createdAt: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'alert' | 'sos';
  createdAt: string;
  read: boolean;
}

export interface WalletTransaction {
  id: string;
  userId: string;
  type: 'credit' | 'debit';
  amount: number;
  gateway: 'cash' | 'bkash' | 'nagad' | 'rocket' | 'system';
  description: string;
  createdAt: string;
  status: 'completed' | 'pending';
}
