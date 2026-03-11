export type UserRole = 'admin' | 'pharmacist' | 'customer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  avatar?: string;
  createdAt: Date;
}

export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  category: string;
  manufacturer: string;
  batchNumber: string;
  price: number;
  quantity: number;
  unit: string;
  expiryDate: Date;
  description?: string;
  requiresPrescription: boolean;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  medicine: Medicine;
  quantity: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  prescriptionUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  medicineId: string;
  medicineName: string;
  quantity: number;
  price: number;
}

export interface DashboardStats {
  totalMedicines: number;
  totalOrders: number;
  lowStockCount: number;
  expiredCount: number;
  todayOrders: number;
  revenue: number;
}
