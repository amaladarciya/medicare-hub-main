import { MainLayout } from '@/components/layout/MainLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { mockMedicines } from '@/data/mockMedicines';
import { mockOrders } from '@/data/mockOrders';
import { 
  Pill, 
  Package, 
  AlertTriangle, 
  Clock,
  TrendingUp,
  DollarSign,
  Activity,
  Users
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const lowStockMedicines = mockMedicines.filter(m => m.quantity < 10);
  const expiredMedicines = mockMedicines.filter(m => new Date(m.expiryDate) < new Date());
  const pendingOrders = mockOrders.filter(o => o.status === 'pending');
  const totalRevenue = mockOrders
    .filter(o => o.status === 'delivered')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <MainLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here's an overview of your pharmacy.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Medicines"
            value={mockMedicines.length}
            icon={Pill}
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Total Orders"
            value={mockOrders.length}
            icon={Package}
            trend={{ value: 8, isPositive: true }}
          />
          <StatsCard
            title="Low Stock Items"
            value={lowStockMedicines.length}
            icon={AlertTriangle}
            variant="warning"
          />
          <StatsCard
            title="Expired Items"
            value={expiredMedicines.length}
            icon={Clock}
            variant="danger"
          />
        </div>

        {/* Secondary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCard
            title="Revenue (This Month)"
            value={`$${totalRevenue.toFixed(2)}`}
            icon={DollarSign}
            variant="success"
          />
          <StatsCard
            title="Pending Orders"
            value={pendingOrders.length}
            icon={Activity}
          />
          <StatsCard
            title="Active Customers"
            value={42}
            icon={Users}
            trend={{ value: 5, isPositive: true }}
          />
        </div>

        {/* Quick Actions & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Low Stock Alert */}
          <div className="bg-card rounded-xl border shadow-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-warning" />
                Low Stock Alerts
              </h2>
              <Link to="/low-stock">
                <Button variant="ghost" size="sm">View All</Button>
              </Link>
            </div>
            <div className="space-y-3">
              {lowStockMedicines.slice(0, 4).map((medicine) => (
                <div
                  key={medicine.id}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                >
                  <div>
                    <p className="font-medium">{medicine.name}</p>
                    <p className="text-sm text-muted-foreground">{medicine.category}</p>
                  </div>
                  <Badge variant="outline" className="bg-warning/10 text-warning border-warning/30">
                    {medicine.quantity} left
                  </Badge>
                </div>
              ))}
              {lowStockMedicines.length === 0 && (
                <p className="text-center text-muted-foreground py-4">No low stock items</p>
              )}
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-card rounded-xl border shadow-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Package className="w-5 h-5 text-primary" />
                Recent Orders
              </h2>
              <Link to="/orders">
                <Button variant="ghost" size="sm">View All</Button>
              </Link>
            </div>
            <div className="space-y-3">
              {mockOrders.slice(0, 4).map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                >
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-sm text-muted-foreground">{order.customerName}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">${order.totalAmount.toFixed(2)}</p>
                    <Badge
                      variant="outline"
                      className={
                        order.status === 'delivered'
                          ? 'bg-success/10 text-success border-success/30'
                          : order.status === 'pending'
                          ? 'bg-warning/10 text-warning border-warning/30'
                          : 'bg-primary/10 text-primary border-primary/30'
                      }
                    >
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-card rounded-xl border shadow-card p-6">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            <Link to="/medicines/add">
              <Button variant="pharmacy">
                <Pill className="w-4 h-4 mr-2" />
                Add Medicine
              </Button>
            </Link>
            <Link to="/orders/create">
              <Button variant="outline">
                <Package className="w-4 h-4 mr-2" />
                Create Order
              </Button>
            </Link>
            <Link to="/low-stock">
              <Button variant="outline">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Check Stock
              </Button>
            </Link>
            <Link to="/expiry-alerts">
              <Button variant="outline">
                <Clock className="w-4 h-4 mr-2" />
                Expiry Report
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
