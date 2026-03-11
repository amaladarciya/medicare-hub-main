import { useParams, Link, useNavigate } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { mockMedicines } from '@/data/mockMedicines';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import {
  ArrowLeft,
  Edit,
  Trash2,
  ShoppingCart,
  Pill,
  Calendar,
  Building,
  Package,
  FileText,
  AlertTriangle,
} from 'lucide-react';
import { toast } from 'sonner';

export default function MedicineDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();

  const medicine = mockMedicines.find((m) => m.id === id);

  if (!medicine) {
    return (
      <MainLayout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-2">Medicine not found</h2>
          <p className="text-muted-foreground mb-4">The medicine you're looking for doesn't exist.</p>
          <Link to="/medicines">
            <Button>Back to Medicines</Button>
          </Link>
        </div>
      </MainLayout>
    );
  }

  const isLowStock = medicine.quantity < 10;
  const isExpired = new Date(medicine.expiryDate) < new Date();
  const isAdmin = user?.role === 'admin' || user?.role === 'pharmacist';

  const handleDelete = () => {
    toast.success('Medicine deleted successfully');
    navigate('/medicines');
  };

  const handleAddToCart = () => {
    if (medicine.requiresPrescription) {
      toast.error('This medicine requires a prescription');
      return;
    }
    addToCart(medicine);
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto animate-fade-in">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link to="/medicines">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-3xl font-bold">{medicine.name}</h1>
            <p className="text-muted-foreground mt-1">{medicine.genericName}</p>
          </div>
          {isAdmin && (
            <div className="flex gap-2">
              <Link to={`/medicines/edit/${medicine.id}`}>
                <Button variant="outline">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </Link>
              <Button variant="destructive" onClick={handleDelete}>
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image/Icon Card */}
            <div className="bg-card rounded-xl border shadow-card overflow-hidden">
              <div className="h-64 bg-gradient-to-br from-primary/10 to-accent flex items-center justify-center">
                <div className="w-32 h-32 rounded-3xl bg-primary/10 flex items-center justify-center">
                  <Pill className="w-16 h-16 text-primary" />
                </div>
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge>{medicine.category}</Badge>
                  {medicine.requiresPrescription && (
                    <Badge variant="secondary">Prescription Required</Badge>
                  )}
                  {isExpired && <Badge variant="destructive">Expired</Badge>}
                  {isLowStock && !isExpired && (
                    <Badge className="bg-warning text-warning-foreground">Low Stock</Badge>
                  )}
                </div>
                <p className="text-muted-foreground">
                  {medicine.description || 'No description available.'}
                </p>
              </div>
            </div>

            {/* Details Grid */}
            <div className="bg-card rounded-xl border shadow-card p-6">
              <h2 className="text-lg font-semibold mb-4">Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Building className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Manufacturer</p>
                    <p className="font-medium">{medicine.manufacturer}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <FileText className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Batch Number</p>
                    <p className="font-medium">{medicine.batchNumber}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Package className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Unit</p>
                    <p className="font-medium capitalize">{medicine.unit}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Calendar className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Expiry Date</p>
                    <p className="font-medium">
                      {new Date(medicine.expiryDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Price & Stock Card */}
            <div className="bg-card rounded-xl border shadow-card p-6">
              <div className="text-center mb-6">
                <p className="text-4xl font-bold text-primary">
                  ${medicine.price.toFixed(2)}
                </p>
                <p className="text-muted-foreground">per {medicine.unit}</p>
              </div>

              <div className="p-4 bg-muted/50 rounded-lg mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">In Stock</span>
                  <span
                    className={`font-semibold ${
                      isLowStock ? 'text-warning' : 'text-success'
                    }`}
                  >
                    {medicine.quantity} {medicine.unit}
                  </span>
                </div>
              </div>

              {isLowStock && (
                <div className="flex items-center gap-2 p-3 bg-warning/10 rounded-lg mb-6 text-warning">
                  <AlertTriangle className="w-5 h-5" />
                  <span className="text-sm font-medium">Low stock alert</span>
                </div>
              )}

              {user?.role === 'customer' && !isExpired && medicine.quantity > 0 && (
                <Button
                  variant="pharmacy"
                  className="w-full"
                  size="lg"
                  onClick={handleAddToCart}
                  disabled={medicine.requiresPrescription}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {medicine.requiresPrescription
                    ? 'Prescription Required'
                    : 'Add to Cart'}
                </Button>
              )}

              {isExpired && (
                <div className="text-center text-destructive text-sm font-medium">
                  This medicine has expired
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
