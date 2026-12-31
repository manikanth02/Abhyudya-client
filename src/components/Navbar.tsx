import { useState } from 'react';
import { Menu, QrCode, Ticket, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BrandLogo } from './BrandLogo';
import type { AuthModalMode } from './AuthModal';

interface NavbarProps {
  onOpenAuth: (mode: AuthModalMode) => void;
}

export function Navbar({ onOpenAuth }: NavbarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, pass } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSectionLink = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/${hash}`);
      return;
    }
    const el = document.getElementById(hash.replace('#', ''));
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const goToWorkspace = () => {
    setMobileOpen(false);
    if (!user) return onOpenAuth('login');
    if (user.role === 'ADMIN') navigate('/admin');
    else if (user.role === 'SEVA_VOLUNTEER') navigate('/seva');
    else navigate('/dashboard');
  };

  const navItems = [
    {
      label: 'Home',
      active: location.pathname === '/',
      action: () => {
        setMobileOpen(false);
        navigate('/');
      },
    },
    {
      label: 'Nine Sankalps',
      active: location.pathname.startsWith('/sankalps'),
      action: () => handleSectionLink('#nine-sankalps'),
    },
    {
      label: 'Matchless Gifts',
      active: location.pathname.startsWith('/matchless-gifts'),
      action: () => {
        setMobileOpen(false);
        navigate('/matchless-gifts');
      },
    },
    {
      label: 'Bhagavad Gita',
      active: location.pathname.startsWith('/bhagavad-gita'),
      action: () => {
        setMobileOpen(false);
        navigate('/bhagavad-gita');
      },
    },
    {
      label: 'About Abhyudaya',
      active: false,
      action: () => handleSectionLink('#about-abhyudaya'),
    },
    {
      label: 'Event Info',
      active: false,
      action: () => handleSectionLink('#event-info'),
    },
  ];

  return (
    <header className="sticky top-0 z-30 bg-navy-950/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <Link to="/" onClick={() => setMobileOpen(false)}>
          <BrandLogo size="sm" light />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs font-bold text-slate-200">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className={`relative py-1 transition-colors whitespace-nowrap ${
                item.active ? 'text-amber-300' : 'hover:text-amber-300'
              }`}
            >
              {item.label}
              {item.active && (
                <span className="absolute bottom-0 inset-x-0 h-0.5 rounded-full bg-saffron-400" />
              )}
            </button>
          ))}
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          {user ? (
            <button
              type="button"
              onClick={goToWorkspace}
              className="px-4 py-2 rounded-xl font-bold text-xs sm:text-sm text-white bg-abhyudaya-cta shadow-md hover:opacity-95 transition inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Ticket className="w-4 h-4" />
              {user.role === 'ADMIN'
                ? 'Admin Console'
                : user.role === 'SEVA_VOLUNTEER'
                ? 'Seva Workspace'
                : 'My Dashboard'}
            </button>
          ) : (
            <>
              {pass && (
                <button
                  type="button"
                  onClick={() => navigate('/pass')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-amber-300 border border-amber-400/40 hover:bg-white/10 transition whitespace-nowrap"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  Saved Pass
                </button>
              )}
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white border border-white/25 hover:bg-white/10 transition whitespace-nowrap"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold text-white bg-abhyudaya-cta shadow-lg shadow-orange-500/25 hover:opacity-95 transition whitespace-nowrap"
              >
                Register Free
              </button>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <div className="flex sm:hidden items-center gap-2">
          {!user && (
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-extrabold text-white bg-abhyudaya-cta shadow"
            >
              Register Free
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="w-10 h-10 rounded-xl text-white bg-white/10 hover:bg-white/15 flex items-center justify-center transition"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy-900 border-t border-white/10 px-4 py-4 space-y-1.5">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className={`flex items-center justify-between w-full min-h-[44px] text-left px-3.5 py-2.5 rounded-xl text-sm font-bold transition ${
                item.active
                  ? 'bg-white/10 text-amber-300'
                  : 'text-slate-100 hover:bg-white/10'
              }`}
            >
              <span>{item.label}</span>
              {item.active && <span className="w-2 h-2 rounded-full bg-saffron-400" />}
            </button>
          ))}
          <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-2">
            {user ? (
              <button
                type="button"
                onClick={goToWorkspace}
                className="w-full min-h-[46px] py-2.5 rounded-xl font-bold text-sm text-white bg-abhyudaya-cta"
              >
                {user.role === 'ADMIN'
                  ? 'Admin Console'
                  : user.role === 'SEVA_VOLUNTEER'
                  ? 'Seva Workspace'
                  : 'My Dashboard'}
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('register');
                  }}
                  className="w-full min-h-[46px] py-2.5 rounded-xl font-extrabold text-sm text-white bg-abhyudaya-cta shadow"
                >
                  Register Now – Free Pass
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('login');
                  }}
                  className="w-full min-h-[46px] py-2.5 rounded-xl font-bold text-sm text-white border border-white/25 hover:bg-white/10"
                >
                  Already Registered? Login
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
