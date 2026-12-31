import { BookOpen, Compass, Gift, Home, LogOut, QrCode, Share2, User as UserIcon } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo } from '../BrandLogo';

interface ParticipantShellProps {
  children: React.ReactNode;
}

export function ParticipantShell({ children }: ParticipantShellProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const navItems = [
    { label: 'Home', mobileLabel: 'Home', to: '/dashboard', icon: Home },
    { label: 'Sankalps', mobileLabel: 'Sankalps', to: '/sankalps', icon: Compass },
    { label: 'My Impact', mobileLabel: 'Impact', to: '/impact', icon: Share2 },
    { label: 'Matchless Gifts', mobileLabel: 'Gifts', to: '/matchless-gifts', icon: Gift },
    { label: 'Bhagavad Gita', mobileLabel: 'Gita', to: '/bhagavad-gita', icon: BookOpen },
    { label: 'My Pass', mobileLabel: 'Pass', to: '/pass', icon: QrCode },
    { label: 'Profile', mobileLabel: 'Profile', to: '/profile', icon: UserIcon },
  ];

  const isActive = (path: string) => {
    if (path === '/sankalps') {
      return location.pathname === '/sankalps' || location.pathname.startsWith('/sankalps/');
    }
    if (path === '/matchless-gifts') {
      return (
        location.pathname === '/matchless-gifts' ||
        location.pathname.startsWith('/matchless-gifts/')
      );
    }
    if (path === '/bhagavad-gita') {
      return (
        location.pathname === '/bhagavad-gita' ||
        location.pathname.startsWith('/bhagavad-gita/')
      );
    }
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 text-navy-900">
      {/* Compact Header (Mobile & Desktop) */}
      <header className="no-print sticky top-0 z-30 bg-navy-950/95 backdrop-blur-md text-white border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
          <Link to="/dashboard" className="shrink-0">
            <BrandLogo size="sm" light />
          </Link>

          {/* Desktop Compact Top Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`px-2.5 xl:px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition ${
                    active
                      ? 'bg-abhyudaya-cta text-white shadow'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <item.icon className="w-3.5 h-3.5 shrink-0" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right User / Logout */}
          <div className="flex items-center gap-2">
            {user && (
              <>
                <Link
                  to="/profile"
                  className="w-8 h-8 rounded-full bg-white/15 border border-white/20 flex items-center justify-center text-xs font-extrabold text-amber-300 hover:bg-white/25 transition"
                  title="Profile"
                >
                  {user.fullName.charAt(0).toUpperCase()}
                </Link>
                <button
                  type="button"
                  onClick={async () => {
                    await logout();
                    navigate('/');
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-bold text-slate-200 inline-flex items-center gap-1 transition"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Scrollable Content (Padded for fixed mobile bottom nav) */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 pt-5 pb-24 lg:pb-12">
        {children}
      </main>

      {/* Fixed Bottom Navigation on Mobile & Tablet */}
      <nav
        aria-label="Participant navigation"
        className="no-print lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 shadow-[0_-4px_20px_rgba(19,35,71,0.08)]"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="grid grid-cols-7 h-16 max-w-xl mx-auto">
          {navItems.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative flex flex-col items-center justify-center gap-1 transition-colors ${
                  active ? 'text-saffron-600' : 'text-slate-500 hover:text-navy-900'
                }`}
              >
                {active && (
                  <span className="absolute top-0 w-7 h-0.5 rounded-full bg-abhyudaya-cta" />
                )}
                <item.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${active ? 'stroke-[2.5]' : 'stroke-[1.9]'}`} />
                <span className={`text-[9.5px] sm:text-[10px] leading-none ${active ? 'font-extrabold' : 'font-semibold'}`}>
                  {item.mobileLabel}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
