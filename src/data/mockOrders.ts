import { Order } from '@/types';

export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    customerId: '3',
    customerName: 'Jane Customer',
    items: [
      { medicineId: '1', medicineName: 'Paracetamol 500mg', quantity: 2, price: 5.99 },
      { medicineId: '5', medicineName: 'Cetirizine 10mg', quantity: 1, price: 9.99 },
    ],
    totalAmount: 21.97,
    status: 'delivered',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-17'),
  },
  {
    id: 'ORD-002',
    customerId: '3',
    customerName: 'Jane Customer',
    items: [
      { medicineId: '2', medicineName: 'Amoxicillin 250mg', quantity: 1, price: 12.99 },
    ],
    totalAmount: 12.99,
    status: 'processing',
    prescriptionUrl: '/prescriptions/rx-001.pdf',
    createdAt: new Date('2024-01-18'),
    updatedAt: new Date('2024-01-18'),
  },
  {
    id: 'ORD-003',
    customerId: '4',
    customerName: 'Mike Wilson',
    items: [
      { medicineId: '7', medicineName: 'Vitamin D3 1000IU', quantity: 3, price: 11.49 },
      { medicineId: '8', medicineName: 'Aspirin 100mg', quantity: 2, price: 6.99 },
    ],
    totalAmount: 48.45,
    status: 'pending',
    createdAt: new Date('2024-01-19'),
    updatedAt: new Date('2024-01-19'),
  },
  {
    id: 'ORD-004',
    customerId: '5',
    customerName: 'Sarah Brown',
    items: [
      { medicineId: '3', medicineName: 'Ibuprofen 400mg', quantity: 1, price: 8.49 },
    ],
    totalAmount: 8.49,
    status: 'shipped',
    createdAt: new Date('2024-01-19'),
    updatedAt: new Date('2024-01-20'),
  },
];
