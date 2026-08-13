import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, Vehicle, FareRule, UnionArea, RideRequest, Complaint, 
  AppNotification, WalletTransaction, UserRole 
} from '../types';
import { 
  INITIAL_USERS, INITIAL_VEHICLES, INITIAL_FARES, INITIAL_UNIONS, 
  INITIAL_RIDES, INITIAL_COMPLAINTS, INITIAL_NOTIFICATIONS 
} from '../data/mockData';

interface AppContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  users: User[];
  unions: UnionArea[];
  vehicles: Vehicle[];
  fares: FareRule[];
  rides: RideRequest[];
  complaints: Complaint[];
  notifications: AppNotification[];
  walletTransactions: WalletTransaction[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isSOSModalOpen: boolean;
  setIsSOSModalOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  activeRide: RideRequest | null;
  
  // Actions
  switchRoleQuickly: (role: UserRole) => void;
  registerUser: (newUser: Omit<User, 'id' | 'status' | 'registeredAt' | 'walletBalance'>) => User;
  verifyUserStatus: (userId: string, newStatus: 'approved' | 'rejected') => void;
  createRideRequest: (rideData: Omit<RideRequest, 'id' | 'status' | 'createdAt'>) => RideRequest;
  updateRideStatus: (rideId: string, status: RideRequest['status'], driverId?: string) => void;
  addVehicle: (vehicleData: Omit<Vehicle, 'id'>) => void;
  assignDriverToVehicle: (vehicleId: string, driverId: string | undefined) => void;
  addComplaint: (complaint: Omit<Complaint, 'id' | 'status' | 'createdAt'>) => void;
  updateFareRule: (rule: FareRule) => void;
  topupWallet: (userId: string, amount: number, gateway: 'bkash' | 'nagad' | 'rocket') => void;
  triggerSOSAlert: (locationDetails: string) => void;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('gramin_ride_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('gramin_ride_current_user');
    if (saved) return JSON.parse(saved);
    return INITIAL_USERS[0]; // Default Passenger
  });

  const [unions] = useState<UnionArea[]>(INITIAL_UNIONS);

  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    const saved = localStorage.getItem('gramin_ride_vehicles');
    return saved ? JSON.parse(saved) : INITIAL_VEHICLES;
  });

  const [fares, setFares] = useState<FareRule[]>(() => {
    const saved = localStorage.getItem('gramin_ride_fares');
    return saved ? JSON.parse(saved) : INITIAL_FARES;
  });

  const [rides, setRides] = useState<RideRequest[]>(() => {
    const saved = localStorage.getItem('gramin_ride_rides');
    return saved ? JSON.parse(saved) : INITIAL_RIDES;
  });

  const [complaints, setComplaints] = useState<Complaint[]>(() => {
    const saved = localStorage.getItem('gramin_ride_complaints');
    return saved ? JSON.parse(saved) : INITIAL_COMPLAINTS;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('gramin_ride_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [walletTransactions, setWalletTransactions] = useState<WalletTransaction[]>([]);

  const [activeTab, setActiveTab] = useState<string>('ride');
  const [isSOSModalOpen, setIsSOSModalOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('gramin_ride_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('gramin_ride_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('gramin_ride_vehicles', JSON.stringify(vehicles));
  }, [vehicles]);

  useEffect(() => {
    localStorage.setItem('gramin_ride_fares', JSON.stringify(fares));
  }, [fares]);

  useEffect(() => {
    localStorage.setItem('gramin_ride_rides', JSON.stringify(rides));
  }, [rides]);

  useEffect(() => {
    localStorage.setItem('gramin_ride_complaints', JSON.stringify(complaints));
  }, [complaints]);

  useEffect(() => {
    localStorage.setItem('gramin_ride_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Derived current active ride for passenger or driver
  const activeRide = rides.find(r => 
    (currentUser?.role === 'passenger' && r.passengerId === currentUser?.id && r.status !== 'completed' && r.status !== 'cancelled') ||
    (currentUser?.role === 'driver' && r.driverId === currentUser?.id && r.status !== 'completed' && r.status !== 'cancelled')
  ) || null;

  const switchRoleQuickly = (role: UserRole) => {
    const targetUser = users.find(u => u.role === role);
    if (targetUser) {
      setCurrentUser(targetUser);
      if (role === 'admin') setActiveTab('admin');
      else if (role === 'owner') setActiveTab('owner');
      else if (role === 'driver') setActiveTab('driver');
      else setActiveTab('ride');
    }
  };

  const registerUser = (newUser: Omit<User, 'id' | 'status' | 'registeredAt' | 'walletBalance'>): User => {
    const created: User = {
      ...newUser,
      id: `u-${Date.now()}`,
      status: 'pending', // Starts as pending verification
      registeredAt: new Date().toISOString(),
      walletBalance: 0
    };

    setUsers(prev => [created, ...prev]);
    setCurrentUser(created);
    
    // Add admin notification
    const adminNotif: AppNotification = {
      id: `n-${Date.now()}`,
      userId: 'u-admin-1',
      title: 'নতুন রেজিস্ট্রেশন জমা পড়েছে',
      message: `${created.name} (${created.role}) NID যাচাইকরণের জন্য অপেক্ষা করছেন।`,
      type: 'warning',
      createdAt: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [adminNotif, ...prev]);

    return created;
  };

  const verifyUserStatus = (userId: string, newStatus: 'approved' | 'rejected') => {
    const updatedUsers = users.map(u => {
      if (u.id === userId) {
        return {
          ...u,
          status: newStatus,
          approvedAt: newStatus === 'approved' ? newDateIso() : u.approvedAt
        };
      }
      return u;
    });

    setUsers(updatedUsers);

    // If active user updated, reflect change
    if (currentUser && currentUser.id === userId) {
      setCurrentUser(prev => prev ? { ...prev, status: newStatus, approvedAt: newStatus === 'approved' ? newDateIso() : prev.approvedAt } : null);
    }

    const targetUser = users.find(u => u.id === userId);
    if (targetUser) {
      const notif: AppNotification = {
        id: `n-${Date.now()}`,
        userId: userId,
        title: newStatus === 'approved' ? 'অ্যাকাউন্ট অনুমোদিত হয়েছে!' : 'রেজিস্ট্রেশন প্রত্যাখ্যাত হয়েছে',
        message: newStatus === 'approved' 
          ? 'আপনার এনআইডি ও তথ্য সফলভাবে অ্যাডমিন কর্তৃক যাচাই করা হয়েছে। এখন থেকে সব সার্ভিস ব্যবহার করতে পারবেন।'
          : 'আপনার প্রদত্ত এনআইডি বা তথ্যে ত্রুটি রয়েছে। অনুগ্রহ করে সঠিক তথ্য দিয়ে পুনরায় রেজিস্ট্রেশন করুন।',
        type: newStatus === 'approved' ? 'success' : 'alert',
        createdAt: newDateIso(),
        read: false
      };
      setNotifications(prev => [notif, ...prev]);
    }
  };

  const newDateIso = () => new Date().toISOString();

  const createRideRequest = (rideData: Omit<RideRequest, 'id' | 'status' | 'createdAt'>): RideRequest => {
    const created: RideRequest = {
      ...rideData,
      id: `ride-${Date.now()}`,
      status: 'requested',
      createdAt: newDateIso(),
      currentLat: 25.385,
      currentLng: 89.215
    };

    setRides(prev => [created, ...prev]);

    // Send notification to online drivers
    const driverUsers = users.filter(u => u.role === 'driver' && u.status === 'approved');
    const newNotifs: AppNotification[] = driverUsers.map(d => ({
      id: `n-${Date.now()}-${Math.random()}`,
      userId: d.id,
      title: 'নতুন রাইড রিকোয়েস্ট!',
      message: `${created.pickupStand} -> ${created.dropoffStand} (${created.fareAmount} ৳)`,
      type: 'info',
      createdAt: newDateIso(),
      read: false
    }));

    setNotifications(prev => [...newNotifs, ...prev]);

    return created;
  };

  const updateRideStatus = (rideId: string, status: RideRequest['status'], driverId?: string) => {
    setRides(prev => prev.map(r => {
      if (r.id === rideId) {
        const assignedDriver = driverId ? users.find(u => u.id === driverId) : undefined;
        const assignedVehicle = assignedDriver ? vehicles.find(v => v.driverId === assignedDriver.id) : undefined;

        let updated: RideRequest = {
          ...r,
          status,
          driverId: driverId || r.driverId,
          driverName: assignedDriver ? assignedDriver.name : r.driverName,
          driverPhone: assignedDriver ? assignedDriver.phone : r.driverPhone,
          driverPhoto: assignedDriver ? assignedDriver.photoUrl : r.driverPhoto,
          vehiclePlate: assignedVehicle ? assignedVehicle.plateNumber : r.vehiclePlate
        };

        if (status === 'in_progress') updated.startedAt = newDateIso();
        if (status === 'completed') updated.completedAt = newDateIso();

        // Wallet update on completion
        if (status === 'completed' && updated.driverId) {
          // Driver gets fare minus 10% system commission
          const driverEarning = Math.round(updated.fareAmount * 0.9);
          setUsers(userList => userList.map(u => {
            if (u.id === updated.driverId) {
              return { ...u, walletBalance: u.walletBalance + driverEarning };
            }
            return u;
          }));
        }

        return updated;
      }
      return r;
    }));
  };

  const addVehicle = (vehicleData: Omit<Vehicle, 'id'>) => {
    const newVehicle: Vehicle = {
      ...vehicleData,
      id: `v-${Date.now()}`
    };
    setVehicles(prev => [newVehicle, ...prev]);
  };

  const assignDriverToVehicle = (vehicleId: string, driverId: string | undefined) => {
    setVehicles(prev => prev.map(v => {
      if (v.id === vehicleId) {
        return { ...v, driverId };
      }
      return v;
    }));

    if (driverId) {
      setUsers(prev => prev.map(u => {
        if (u.id === driverId) {
          return { ...u, vehicleId };
        }
        return u;
      }));
    }
  };

  const addComplaint = (complaintData: Omit<Complaint, 'id' | 'status' | 'createdAt'>) => {
    const newCmp: Complaint = {
      ...complaintData,
      id: `cmp-${Date.now()}`,
      status: 'open',
      createdAt: newDateIso()
    };
    setComplaints(prev => [newCmp, ...prev]);
  };

  const updateFareRule = (rule: FareRule) => {
    setFares(prev => {
      const exists = prev.some(f => f.id === rule.id);
      if (exists) {
        return prev.map(f => f.id === rule.id ? rule : f);
      }
      return [...prev, rule];
    });
  };

  const topupWallet = (userId: string, amount: number, gateway: 'bkash' | 'nagad' | 'rocket') => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        return { ...u, walletBalance: u.walletBalance + amount };
      }
      return u;
    }));

    if (currentUser && currentUser.id === userId) {
      setCurrentUser(prev => prev ? { ...prev, walletBalance: prev.walletBalance + amount } : null);
    }

    const tx: WalletTransaction = {
      id: `tx-${Date.now()}`,
      userId,
      type: 'credit',
      amount,
      gateway,
      description: `${gateway.toUpperCase()} মাধ্যমে রিচার্জ`,
      createdAt: newDateIso(),
      status: 'completed'
    };

    setWalletTransactions(prev => [tx, ...prev]);
  };

  const triggerSOSAlert = (locationDetails: string) => {
    if (!currentUser) return;

    // Send SOS to admin & nearby drivers
    const adminNotif: AppNotification = {
      id: `sos-${Date.now()}`,
      userId: 'u-admin-1',
      title: '🚨 জরুরি বিপদ সংকেত (SOS ALERT)!',
      message: `${currentUser.name} (${currentUser.phone}) স্থান: ${locationDetails}`,
      type: 'sos',
      createdAt: newDateIso(),
      read: false
    };

    setNotifications(prev => [adminNotif, ...prev]);
  };

  const resetAllData = () => {
    localStorage.clear();
    setUsers(INITIAL_USERS);
    setCurrentUser(INITIAL_USERS[0]);
    setVehicles(INITIAL_VEHICLES);
    setFares(INITIAL_FARES);
    setRides(INITIAL_RIDES);
    setComplaints(INITIAL_COMPLAINTS);
    setNotifications(INITIAL_NOTIFICATIONS);
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      setCurrentUser,
      users,
      unions,
      vehicles,
      fares,
      rides,
      complaints,
      notifications,
      walletTransactions,
      activeTab,
      setActiveTab,
      isSOSModalOpen,
      setIsSOSModalOpen,
      isAuthModalOpen,
      setIsAuthModalOpen,
      activeRide,
      switchRoleQuickly,
      registerUser,
      verifyUserStatus,
      createRideRequest,
      updateRideStatus,
      addVehicle,
      assignDriverToVehicle,
      addComplaint,
      updateFareRule,
      topupWallet,
      triggerSOSAlert,
      resetAllData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
