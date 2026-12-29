import { useState } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';
import { RegistrationFlowForm } from '../components/RegistrationFlowForm';
import { AuthModal } from '../components/AuthModal';
import type { User } from '../types';

export function VolunteerRegisterPage() {
  const navigate = useNavigate();
  const [loginOpen, setLoginOpen] = useState(false);

  const handleSuccess = (user: User) => {
    if (user.role === 'ADMIN') navigate('/admin');
    else if (user.role === 'SEVA_VOLUNTEER') navigate('/seva');
    else navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-abhyudaya-hero flex flex-col">
      <header className="px-4 sm:px-6 py-4 flex items-center justify-between max-w-5xl mx-auto w-full">
        <BrandLogo size="sm" light />
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" /> Public Home
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 pb-12">
        <div className="w-full max-w-lg rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
          <div className="bg-abhyudaya-ribbon px-6 py-5 text-white">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-navy-900/70 text-[11px] font-extrabold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
              Seva Team Onboarding
            </div>
            <h1 className="text-xl font-extrabold">Seva Volunteer Registration</h1>
            <p className="text-xs text-white/90 mt-0.5">
              Abhyudaya 2027 • ISKCON Navi Mumbai / IIYC
            </p>
          </div>

          <div className="p-6">
            <RegistrationFlowForm role="SEVA_VOLUNTEER" onSuccess={handleSuccess} />

            <div className="mt-5 pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
              Already registered as a Seva Volunteer?{' '}
              <button
                type="button"
                onClick={() => setLoginOpen(true)}
                className="font-bold text-royal-600 hover:underline"
              >
                Login here
              </button>
            </div>
          </div>
        </div>
      </main>

      <AuthModal
        open={loginOpen}
        initialMode="login"
        onClose={() => setLoginOpen(false)}
      />
    </div>
  );
}
