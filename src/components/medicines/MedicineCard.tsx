import { Medicine } from '@/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Eye, Pill } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface MedicineCardProps {
  medicine: Medicine;
}

export function MedicineCard({ medicine }: MedicineCardProps) {
  const { user } = useAuth();
  const { addToCart } = useCart();
  
  const isLowStock = medicine.quantity < 10;
  const isExpired = new Date(medicine.expiryDate) < new Date();
  const isExpiringSoon = new Date(medicine.expiryDate) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  return (
    <div className="group bg-card rounded-xl border shadow-card overflow-hidden transition-all duration-300 hover:shadow-elevated hover:-translate-y-1">
      {/* Image/Icon area */}
      <div className="relative h-40 bg-gradient-to-br from-primary/5 to-accent flex items-center justify-center">
        <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
          <Pill className="w-10 h-10 text-primary" />
        </div>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {medicine.requiresPrescription && (
            <Badge variant="secondary" className="text-xs">Rx Required</Badge>
          )}
          {isExpired && (
            <Badge variant="destructive" className="text-xs">Expired</Badge>
          )}
          {!isExpired && isExpiringSoon && (
            <Badge className="text-xs bg-warning text-warning-foreground">Expiring Soon</Badge>
          )}
          {isLowStock && !isExpired && (
            <Badge className="text-xs bg-warning/80 text-warning-foreground">Low Stock</Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="mb-2">
          <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors">
            {medicine.name}
          </h3>
          <p className="text-sm text-muted-foreground">{medicine.genericName}</p>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <Badge variant="outline" className="text-xs">{medicine.category}</Badge>
          <span className="text-xs text-muted-foreground">{medicine.manufacturer}</span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-2xl font-bold text-primary">${medicine.price.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground">per {medicine.unit}</p>
          </div>
          <div className="text-right">
            <p className={cn(
              'text-sm font-medium',
              isLowStock ? 'text-warning' : 'text-muted-foreground'
            )}>
              {medicine.quantity} in stock
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link to={`/medicines/${medicine.id}`} className="flex-1">
            <Button variant="outline" className="w-full" size="sm">
              <Eye className="w-4 h-4 mr-1" />
              View
            </Button>
          </Link>
          {user?.role === 'customer' && !isExpired && medicine.quantity > 0 && (
            <Button
              size="sm"
              className="flex-1"
              onClick={() => addToCart(medicine)}
              disabled={medicine.requiresPrescription}
            >
              <ShoppingCart className="w-4 h-4 mr-1" />
              Add
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
