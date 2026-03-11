import { MainLayout } from '@/components/layout/MainLayout';
import { mockMedicines } from '@/data/mockMedicines';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { Clock, Eye, Trash2, Package } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function ExpiryAlerts() {
  const today = new Date();
  const thirtyDaysFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
  const ninetyDaysFromNow = new Date(today.getTime() + 90 * 24 * 60 * 60 * 1000);

  const getExpiryStatus = (expiryDate: Date) => {
    const expiry = new Date(expiryDate);
    if (expiry < today) {
      return { label: 'Expired', color: 'bg-destructive/10 text-destructive border-destructive/30', priority: 1 };
    }
    if (expiry < thirtyDaysFromNow) {
      return { label: 'Expiring Soon', color: 'bg-destructive/10 text-destructive border-destructive/30', priority: 2 };
    }
    if (expiry < ninetyDaysFromNow) {
      return { label: 'Expiring in 90 days', color: 'bg-warning/10 text-warning border-warning/30', priority: 3 };
    }
    return { label: 'Good', color: 'bg-success/10 text-success border-success/30', priority: 4 };
  };

  const expiryAlertMedicines = mockMedicines
    .filter((m) => new Date(m.expiryDate) < ninetyDaysFromNow)
    .sort((a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime());

  const expired = expiryAlertMedicines.filter((m) => new Date(m.expiryDate) < today);
  const expiringSoon = expiryAlertMedicines.filter(
    (m) => new Date(m.expiryDate) >= today && new Date(m.expiryDate) < thirtyDaysFromNow
  );
  const expiringIn90Days = expiryAlertMedicines.filter(
    (m) => new Date(m.expiryDate) >= thirtyDaysFromNow && new Date(m.expiryDate) < ninetyDaysFromNow
  );

  return (
    <MainLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
            <Clock className="w-6 h-6 text-destructive" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Expiry Alerts</h1>
            <p className="text-muted-foreground mt-1">
              {expiryAlertMedicines.length} medicines need attention
            </p>
          </div>
        </div>

        {/* Alert Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4">
            <p className="text-sm text-destructive font-medium">Expired</p>
            <p className="text-3xl font-bold text-destructive">{expired.length}</p>
          </div>
          <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4">
            <p className="text-sm text-destructive font-medium">Expiring in 30 days</p>
            <p className="text-3xl font-bold text-destructive">{expiringSoon.length}</p>
          </div>
          <div className="bg-warning/10 border border-warning/30 rounded-xl p-4">
            <p className="text-sm text-warning font-medium">Expiring in 90 days</p>
            <p className="text-3xl font-bold text-warning">{expiringIn90Days.length}</p>
          </div>
        </div>

        {/* Table */}
        <div className="bg-card rounded-xl border shadow-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Medicine</TableHead>
                <TableHead>Batch Number</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Days Left</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expiryAlertMedicines.map((medicine) => {
                const expiryStatus = getExpiryStatus(medicine.expiryDate);
                const daysLeft = Math.ceil(
                  (new Date(medicine.expiryDate).getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
                );
                return (
                  <TableRow key={medicine.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{medicine.name}</p>
                        <p className="text-sm text-muted-foreground">{medicine.manufacturer}</p>
                      </div>
                    </TableCell>
                    <TableCell>{medicine.batchNumber}</TableCell>
                    <TableCell className="font-medium">
                      {new Date(medicine.expiryDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <span
                        className={
                          daysLeft <= 0
                            ? 'text-destructive font-semibold'
                            : daysLeft <= 30
                            ? 'text-destructive font-semibold'
                            : 'text-warning font-semibold'
                        }
                      >
                        {daysLeft <= 0 ? 'Expired' : `${daysLeft} days`}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={expiryStatus.color}>
                        {expiryStatus.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {medicine.quantity} {medicine.unit}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Link to={`/medicines/${medicine.id}`}>
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </Link>
                        {daysLeft <= 0 && (
                          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
              {expiryAlertMedicines.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8">
                    <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No expiry alerts at this time</p>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </MainLayout>
  );
}
