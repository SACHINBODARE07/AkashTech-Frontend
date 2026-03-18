import { useState, useEffect } from 'react';
import { useNavigate, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  FileText,
  Video,
  Briefcase,
  Mail,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Bell,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import AdminBlog from '@/components/admin/AdminBlog';
import AdminVideos from '@/components/admin/AdminVideos';
import AdminJobs from '@/components/admin/AdminJobs';
import AdminContacts from '@/components/admin/AdminContacts';
import AdminSettings from '@/components/admin/AdminSettings';
import AdminOverview from '@/components/admin/AdminOverview';

const navItems = [
  { path: '', icon: LayoutDashboard, label: 'Overview' },
  { path: 'blog', icon: FileText, label: 'Blog Posts' },
  { path: 'videos', icon: Video, label: 'Videos' },
  { path: 'jobs', icon: Briefcase, label: 'Careers' },
  { path: 'contacts', icon: Mail, label: 'Messages' },
  { path: 'settings', icon: Settings, label: 'Settings' },
];

export default function AdminDashboard() {
  const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    const checkAuth = async () => {
      if (!api.getToken()) {
        navigate('/akashtech-admin-login');
        return;
      }

      try {
        const { user } = await api.getMe();
        setUser(user);
      } catch {
        api.logout();
        navigate('/akashtech-admin-login');
      }
    };

    checkAuth();
  }, [navigate]);

  const handleLogout = () => {
    api.logout();
    toast({
      title: 'Logged out',
      description: 'You have been signed out successfully.',
    });
    navigate('/akashtech-admin-login');
  };

  const currentPath = location.pathname.replace('/akashtech-admin-panel/', '').replace('/akashtech-admin-panel', '');

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 80 }}
        className="hidden lg:flex flex-col bg-card border-r border-border fixed h-screen z-40"
      >
        <div className="p-4 border-b border-border flex items-center justify-between">
          <AnimatePresence mode="wait">
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">A</span>
                </div>
                <span className="font-display font-bold text-foreground">Admin Panel</span>
              </motion.div>
            )}
          </AnimatePresence>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex-shrink-0"
          >
            <ChevronRight className={`w-5 h-5 transition-transform ${sidebarOpen ? 'rotate-180' : ''}`} />
          </Button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <Link
                key={item.path}
                to={`/akashtech-admin-panel/${item.path}`}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <AnimatePresence mode="wait">
                  {sidebarOpen && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className="font-medium whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <Button
            variant="ghost"
            onClick={handleLogout}
            className={`w-full justify-start gap-3 text-muted-foreground hover:text-destructive ${
              !sidebarOpen && 'justify-center'
            }`}
          >
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span>Logout</span>}
          </Button>
        </div>
      </motion.aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-card border-b border-border z-40 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <span className="text-primary-foreground font-bold">A</span>
          </div>
          <span className="font-display font-bold text-foreground">Admin</span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Bell className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="lg:hidden fixed inset-0 top-16 bg-card z-30 p-4"
          >
            <nav className="space-y-2">
              {navItems.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <Link
                    key={item.path}
                    to={`/akashtech-admin-panel/${item.path}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
              <Button
                variant="ghost"
                onClick={handleLogout}
                className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive mt-4"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </Button>
            </nav>

            <div className="absolute bottom-4 left-4 right-4 p-4 bg-muted rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{user.name}</p>
                  <p className="text-sm text-muted-foreground">{user.role}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main
        className={`flex-1 transition-all ${
          sidebarOpen ? 'lg:ml-[280px]' : 'lg:ml-[80px]'
        } pt-16 lg:pt-0`}
      >
        <div className="p-4 lg:p-8">
          <Routes>
            <Route path="/" element={<AdminOverview />} />
            <Route path="/blog/*" element={<AdminBlog />} />
            <Route path="/videos/*" element={<AdminVideos />} />
            <Route path="/jobs/*" element={<AdminJobs />} />
            <Route path="/contacts/*" element={<AdminContacts />} />
            <Route path="/settings/*" element={<AdminSettings />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
