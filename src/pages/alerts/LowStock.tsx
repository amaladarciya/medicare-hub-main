import { MainLayout } from '@/components/layout/MainLayout';
import { mockMedicines } from '@/data/mockMedicines';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { AlertTriangle, Plus, Eye, Package } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function LowStock() {
  const lowStockMedicines = mockMedicines.filter((m) => m.quantity < 10);

  const getStockLevel = (quantity: number) => {
    if (quantity === 0) return { label: 'Out of Stock', color: 'bg-destructive/10 text-destructive border-destructive/30' };
    if (quantity < 5) return { label: 'Critical', color: 'bg-destructive/10 text-destructive border-destructive/30' };
    return { label: 'Low', color: 'bg-warning/10 text-warning border-warning/30' };
  };

  return (
    <MainLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-warning" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Low Stock Alerts</h1>
              <p className="text-muted-foreground mt-1">
                {lowStockMedicines.length} medicines need restocking
              </p>
            </div>
          </div>
          <Link to="/medicines/add">
            <Button variant="pharmacy">
              <Plus className="w-4 h-4 mr-2" />
              Add Medicine
            </Button>
          </Link>
        </div>

        {/* Alert Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4">
            <p className="text-sm text-destructive font-medium">Out of Stock</p>
            <p className="text-3xl font-bold text-destructive">
              {lowStockMedicines.filter((m) => m.quantity === 0).length}
            </p>
          </div>
          <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4">
            <p className="text-sm text-destructive font-medium">Critical (1-4)</p>
            <p className="text-3xl font-bold text-destructive">
              {lowStockMedicines.filter((m) => m.quantity > 0 && m.quantity < 5).length}
            </p>
          </div>
          <div className="bg-warning/10 border border-warning/30 rounded-xl p-4">
            <p className="text-sm text-warning font-medium">Low (5-9)</p>
            <p className="text-3xl font-bold text-warning">
              {lowStockMedicines.filter((m) => m.quantity >= 5 && m.quantity < 10).length}
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="bg-card rounded-xl border shadow-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Medicine</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Manufacturer</TableHead>
                <TableHead>Current Stock</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lowStockMedicines.map((medicine) => {
                const stockLevel = getStockLevel(medicine.quantity);
                return (
                  <TableRow key={medicine.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{medicine.name}</p>
                        <p className="text-sm text-muted-foreground">{medicine.genericName}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{medicine.category}</Badge>
                    </TableCell>
                    <TableCell>{medicine.manufacturer}</TableCell>
                    <TableCell>
                      <span className="font-semibold">
                        {medicine.quantity} {medicine.unit}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={stockLevel.color}>
                        {stockLevel.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Link to={`/medicines/${medicine.id}`}>
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                );
              })}
              {lowStockMedicines.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8">
                    <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">All medicines are well stocked!</p>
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
