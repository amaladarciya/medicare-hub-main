import { MainLayout } from '@/components/layout/MainLayout';
import { Pill, Shield, Truck, Heart, Users, Award } from 'lucide-react';

export default function About() {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto animate-fade-in">
        {/* Hero */}
        <div className="text-center mb-16">
          <div className="w-20 h-20 rounded-3xl pharmacy-gradient flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Pill className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold mb-4">About Durgzone online</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your trusted partner in healthcare, delivering quality medicines and exceptional service since 2010.
          </p>
        </div>

        {/* Mission */}
        <div className="bg-card rounded-2xl border shadow-card p-8 mb-12">
          <h2 className="text-2xl font-bold mb-4 text-center">Our Mission</h2>
          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
            To make healthcare accessible, affordable, and convenient for everyone by providing 
            genuine medicines and professional pharmaceutical services through modern technology.
          </p>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card rounded-xl border shadow-card p-6 text-center">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Shield className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Quality Assurance</h3>
            <p className="text-muted-foreground">
              100% genuine medicines sourced directly from licensed manufacturers and distributors.
            </p>
          </div>
          <div className="bg-card rounded-xl border shadow-card p-6 text-center">
            <div className="w-14 h-14 rounded-xl bg-success/10 flex items-center justify-center mx-auto mb-4">
              <Truck className="w-7 h-7 text-success" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Fast Delivery</h3>
            <p className="text-muted-foreground">
              Quick and reliable delivery with proper temperature control and packaging.
            </p>
          </div>
          <div className="bg-card rounded-xl border shadow-card p-6 text-center">
            <div className="w-14 h-14 rounded-xl bg-destructive/10 flex items-center justify-center mx-auto mb-4">
              <Heart className="w-7 h-7 text-destructive" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Customer Care</h3>
            <p className="text-muted-foreground">
              24/7 support from licensed pharmacists ready to assist with your healthcare needs.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="pharmacy-gradient rounded-2xl p-8 mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-primary-foreground">
            <div>
              <p className="text-4xl font-bold">10K+</p>
              <p className="text-sm opacity-80">Medicines</p>
            </div>
            <div>
              <p className="text-4xl font-bold">50K+</p>
              <p className="text-sm opacity-80">Customers</p>
            </div>
            <div>
              <p className="text-4xl font-bold">100+</p>
              <p className="text-sm opacity-80">Pharmacists</p>
            </div>
            <div>
              <p className="text-4xl font-bold">99%</p>
              <p className="text-sm opacity-80">Satisfaction</p>
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Dr. Sarah Johnson', role: 'Chief Pharmacist', icon: Award },
              { name: 'Michael Chen', role: 'Operations Director', icon: Users },
              { name: 'Emily Davis', role: 'Customer Success Lead', icon: Heart },
            ].map((member) => (
              <div key={member.name} className="bg-card rounded-xl border shadow-card p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <member.icon className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-muted/50 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-2">Join Our Journey</h2>
          <p className="text-muted-foreground mb-4">
            Be part of the healthcare revolution. Experience modern pharmacy services today.
          </p>
        </div>
      </div>
    </MainLayout>
  );
}
