import { MainLayout } from '@/components/layout/MainLayout';
import { MedicineCard } from '@/components/medicines/MedicineCard';
import { mockMedicines, categories } from '@/data/mockMedicines';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, Pill, Heart, Shield, Truck } from 'lucide-react';
import { useState } from 'react';

export default function CustomerHome() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');

  const featuredMedicines = mockMedicines
    .filter((m) => !m.requiresPrescription && new Date(m.expiryDate) > new Date())
    .slice(0, 4);

  return (
    <MainLayout>
      <div className="space-y-12 animate-fade-in">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl pharmacy-gradient p-8 md:p-12">
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Welcome back, {user?.name?.split(' ')[0]}!
            </h1>
            <p className="text-lg text-primary-foreground/90 mb-6">
              Browse our wide selection of medicines and healthcare products.
              Fast delivery and genuine products guaranteed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search medicines..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-11 h-12 bg-background"
                />
              </div>
              <Link to="/medicines">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  Browse All
                </Button>
              </Link>
            </div>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10">
            <Pill className="w-full h-full" />
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card rounded-xl border shadow-card p-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Genuine Products</h3>
              <p className="text-sm text-muted-foreground">
                100% authentic medicines from verified manufacturers
              </p>
            </div>
          </div>
          <div className="bg-card rounded-xl border shadow-card p-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6 text-success" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Fast Delivery</h3>
              <p className="text-sm text-muted-foreground">
                Get your medicines delivered within 24 hours
              </p>
            </div>
          </div>
          <div className="bg-card rounded-xl border shadow-card p-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center shrink-0">
              <Heart className="w-6 h-6 text-destructive" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Expert Support</h3>
              <p className="text-sm text-muted-foreground">
                24/7 pharmacist consultation available
              </p>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Link to={`/medicines?category=${category}`} key={category}>
                <Badge
                  variant="outline"
                  className="px-4 py-2 text-sm cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {category}
                </Badge>
              </Link>
            ))}
          </div>
        </div>

        {/* Featured Medicines */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Featured Medicines</h2>
            <Link to="/medicines">
              <Button variant="ghost">View All →</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredMedicines.map((medicine, index) => (
              <div
                key={medicine.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <MedicineCard medicine={medicine} />
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-card rounded-2xl border shadow-card p-8 text-center">
          <h2 className="text-2xl font-bold mb-2">Need a Prescription Medicine?</h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Upload your prescription and our pharmacists will verify and process your order.
          </p>
          <Link to="/upload-prescription">
            <Button variant="pharmacy" size="lg">
              Upload Prescription
            </Button>
          </Link>
        </div>
      </div>
    </MainLayout>
  );
}
