import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard,
  Pill,
  Package,
  ShoppingCart,
  Users,
  AlertTriangle,
  Clock,
  FileText,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Home,
  Heart,
  HelpCircle,
  Info,
  Phone,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  roles?: ('admin' | 'pharmacist' | 'customer')[];
}

const navItems: NavItem[] = [
  { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['admin', 'pharmacist'] },
  { title: 'Home', href: '/home', icon: Home, roles: ['customer'] },
  { title: 'Medicines', href: '/medicines', icon: Pill },
  { title: 'Orders', href: '/orders', icon: Package, roles: ['admin', 'pharmacist'] },
  { title: 'My Orders', href: '/my-orders', icon: FileText, roles: ['customer'] },
  { title: 'Cart', href: '/cart', icon: ShoppingCart, roles: ['customer'] },
  { title: 'Low Stock', href: '/low-stock', icon: AlertTriangle, roles: ['admin', 'pharmacist'] },
  { title: 'Expiry Alerts', href: '/expiry-alerts', icon: Clock, roles: ['admin', 'pharmacist'] },
  { title: 'Users', href: '/users', icon: Users, roles: ['admin'] },
  { title: 'Profile', href: '/profile', icon: Heart },
  { title: 'Settings', href: '/settings', icon: Settings },
  { title: 'Help', href: '/help', icon: HelpCircle },
  { title: 'About', href: '/about', icon: Info },
  { title: 'Contact', href: '/contact', icon: Phone },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  const filteredNavItems = navItems.filter(item => {
    if (!item.roles) return true;
    return item.roles.includes(user?.role || 'customer');
  });

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen bg-sidebar transition-all duration-300 border-r border-sidebar-border',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl pharmacy-gradient flex items-center justify-center">
              <Pill className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-sidebar-foreground">PharmaCare</span>
          </div>
        )}
        {collapsed && (
          <div className="w-10 h-10 rounded-xl pharmacy-gradient flex items-center justify-center mx-auto">
            <Pill className="w-6 h-6 text-primary-foreground" />
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            'text-sidebar-foreground hover:bg-sidebar-accent',
            collapsed && 'absolute -right-3 top-5 bg-sidebar border border-sidebar-border rounded-full w-6 h-6'
          )}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <ul className="space-y-1">
          {filteredNavItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                    isActive
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-md'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                  )}
                >
                  <item.icon className="w-5 h-5 shrink-0" />
                  {!collapsed && <span className="font-medium">{item.title}</span>}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User & Logout */}
      <div className="border-t border-sidebar-border p-4">
        {!collapsed && user && (
          <div className="mb-3 px-2">
            <p className="text-sm font-medium text-sidebar-foreground truncate">{user.name}</p>
            <p className="text-xs text-sidebar-foreground/60 capitalize">{user.role}</p>
          </div>
        )}
        <Button
          variant="ghost"
          onClick={logout}
          className={cn(
            'w-full text-sidebar-foreground hover:bg-destructive/20 hover:text-destructive',
            collapsed ? 'px-0 justify-center' : 'justify-start'
          )}
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span className="ml-2">Logout</span>}
        </Button>
      </div>
    </aside>
  );
}
