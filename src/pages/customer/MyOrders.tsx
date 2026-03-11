import { MainLayout } from '@/components/layout/MainLayout';
import { mockOrders } from '@/data/mockOrders';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { Package, Eye, Calendar, DollarSign } from 'lucide-react';

export default function MyOrders() {
  // Filter orders for current customer (in real app, filter by user ID)
  const customerOrders = mockOrders;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-success/10 text-success border-success/30';
      case 'shipped':
        return 'bg-primary/10 text-primary border-primary/30';
      case 'processing':
        return 'bg-accent text-accent-foreground border-accent/30';
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/30';
      case 'cancelled':
        return 'bg-destructive/10 text-destructive border-destructive/30';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">My Orders</h1>
          <p className="text-muted-foreground mt-1">Track and manage your orders</p>
        </div>

        {/* Orders List */}
        {customerOrders.length > 0 ? (
          <div className="space-y-4">
            {customerOrders.map((order) => (
              <div
                key={order.id}
                className="bg-card rounded-xl border shadow-card p-6 hover:shadow-elevated transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Package className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{order.id}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {new Date(order.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant="outline" className={getStatusColor(order.status)}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </Badge>
                    <Link to={`/orders/${order.id}`}>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex flex-wrap gap-4 mb-4">
                    {order.items.slice(0, 3).map((item, index) => (
                      <div key={index} className="text-sm">
                        <span className="font-medium">{item.medicineName}</span>
                        <span className="text-muted-foreground"> x{item.quantity}</span>
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <span className="text-sm text-muted-foreground">
                        +{order.items.length - 3} more items
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <DollarSign className="w-4 h-4" />
                      <span className="text-sm">Total</span>
                    </div>
                    <span className="text-lg font-bold text-primary">
                      ${order.totalAmount.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
              <Package className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold mb-2">No orders yet</h2>
            <p className="text-muted-foreground mb-8">
              Start shopping to see your orders here.
            </p>
            <Link to="/medicines">
              <Button variant="pharmacy">Browse Medicines</Button>
            </Link>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
