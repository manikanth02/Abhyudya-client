import { useEffect, useState } from 'react';
import { Eye, EyeOff, UserCheck, UserPlus, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import type { EntryPass, User } from '../types';
import { RegistrationFlowForm } from './RegistrationFlowForm';

export type AuthModalMode = 'register' | 'login';

interface AuthModalProps {
  open: boolean;
  initialMode?: AuthModalMode;
  onClose: () => void;
}

export function AuthModal({
  open,
  initialMode = 'register',
  onClose,
}: AuthModalProps) {
  const navigate = useNavigate();
  const { setSession } = useAuth();

  const [mode, setMode] = useState<AuthModalMode>(initialMode);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setError(null);
    }
  }, [open, initialMode]);

  if (!open) return null;

  const routeAfterAuth = (user: User) => {
    onClose();
    if (user.role === 'ADMIN') {
      navigate('/admin');
    } else if (user.role === 'SEVA_VOLUNTEER') {
      navigate('/seva');
    } else {
      navigate('/dashboard');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch<{ user: User; pass: EntryPass | null }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      setSession(res.user, res.pass);
      routeAfterAuth(res.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/75 backdrop-blur-sm p-3 sm:p-5 overflow-y-auto">
      <div className="w-full max-w-lg rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden my-auto">
        <div className="bg-abhyudaya-ribbon px-6 py-4 text-white flex items-center justify-between">
          <div>
            <h2 className="font-extrabold text-lg">
              {mode === 'register'
                ? 'Abhyudaya 2027 Registration'
                : 'Login to Your Account'}
            </h2>
            <p className="text-xs text-white/90">
              Sat, 6 Feb 2027 • 3 PM • CIDCO Ground, Kharghar
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-white/20 transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 bg-cream-100 p-1.5 m-5 mb-0 rounded-2xl">
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError(null);
            }}
            className={`py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition ${
              mode === 'register'
                ? 'bg-white text-navy-900 shadow-sm'
                : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            <UserPlus className="w-4 h-4 text-saffron-500" />
            Register Now
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition ${
              mode === 'login'
                ? 'bg-white text-navy-900 shadow-sm'
                : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            <UserCheck className="w-4 h-4 text-royal-600" />
            Login
          </button>
        </div>

        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {mode === 'register' ? (
            <RegistrationFlowForm role="DEVOTEE" onSuccess={routeAfterAuth} />
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Registered Email Address
                </label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-royal-500 focus:outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-4 py-3 pr-10 rounded-xl border border-slate-300 focus:border-royal-500 focus:outline-none text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl font-bold text-white bg-abhyudaya-navy shadow-lg hover:opacity-95 disabled:opacity-50 transition"
              >
                {loading ? 'Signing In...' : 'Login →'}
              </button>

              <div className="flex items-center justify-end pt-1 text-xs">
                <span className="text-slate-400">Single Sign-In</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
