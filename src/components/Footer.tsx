import { useState } from 'react';
import { Calendar, Mail, MapPin, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import type { AuthModalMode } from './AuthModal';

interface FooterProps {
  onOpenAuth: (mode: AuthModalMode) => void;
}

export function Footer({ onOpenAuth }: FooterProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [policyModal, setPolicyModal] = useState<'PRIVACY' | 'TERMS' | null>(null);

  const jumpTo = (hash: string) => {
    if (location.pathname !== '/') {
      navigate(`/${hash}`);
      return;
    }
    const el = document.getElementById(hash.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <footer className="mt-auto bg-navy-950 text-slate-300 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 text-xs">
          {/* Group 1: Abhyudaya Identity */}
          <div className="lg:col-span-4 space-y-3.5">
            <BrandLogo size="sm" light />
            <p className="text-slate-300 leading-relaxed max-w-sm">
              <strong className="text-white">Abhyudaya 2027</strong> is a youth transformation movement by{' '}
              <strong className="text-amber-300">ISKCON Navi Mumbai / IIYC</strong>, uniting{' '}
              <strong>Nasha Mukti</strong> and Bhagavad-gita wisdom for purposeful living.
            </p>
          </div>

          {/* Group 2: Explore */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-extrabold text-white uppercase tracking-widest text-[11px]">
              Explore
            </h4>
            <ul className="space-y-2.5 text-slate-300">
              <li>
                <Link to="/" className="hover:text-amber-300 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-300 transition">
                  About Abhyudaya
                </Link>
              </li>
              <li>
                <Link to="/sankalps/nasha-mukti" className="hover:text-amber-300 transition font-bold text-amber-200">
                  Nasha Mukti Sankalp
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpTo('#nine-sankalps')}
                  className="hover:text-amber-300 transition"
                >
                  Nine Sankalps
                </button>
              </li>
              <li>
                <Link to="/matchless-gifts" className="hover:text-amber-300 transition">
                  Matchless Gifts
                </Link>
              </li>
              <li>
                <Link to="/event-info" className="hover:text-amber-300 transition">
                  Event Information
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="hover:text-amber-300 transition"
                >
                  Login / View My Pass
                </button>
              </li>
            </ul>
          </div>

          {/* Group 3: Event & Venue */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-extrabold text-white uppercase tracking-widest text-[11px]">
              Event &amp; Venue
            </h4>
            <div className="space-y-2.5 text-slate-300">
              <div className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Saturday, 6 February 2027 • 3:00 PM Onwards</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-saffron-400 shrink-0 mt-0.5" />
                <a
                  href="https://maps.google.com/?q=CIDCO+Ground+Kharghar+Navi+Mumbai"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white underline decoration-slate-500 underline-offset-2"
                >
                  CIDCO Ground, Kharghar, Navi Mumbai
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>ISKCON Navi Mumbai / IIYC Youth Wing</span>
              </div>
            </div>
          </div>

          {/* Group 4: Connect & Policies */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-extrabold text-white uppercase tracking-widest text-[11px]">
              Connect &amp; Policies
            </h4>
            <ul className="space-y-2.5 text-slate-300">
              <li>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-amber-300 transition"
                >
                  Instagram • @abhyuday.youth
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-amber-300 transition"
                >
                  Facebook • ISKCON Navi Mumbai
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setPolicyModal('PRIVACY')}
                  className="hover:text-amber-300 transition underline underline-offset-2"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setPolicyModal('TERMS')}
                  className="hover:text-amber-300 transition underline underline-offset-2"
                >
                  Terms &amp; Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 py-4 px-4 text-center text-[11px] text-slate-400">
          © 2027 Abhyudaya • ISKCON Navi Mumbai / IIYC • Free Entry Youth Transformation Movement
        </div>
      </footer>

      {policyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/75 p-4">
          <div className="max-w-lg w-full rounded-2xl bg-white shadow-2xl overflow-hidden">
            <div className="bg-navy-900 text-white px-5 py-4 flex items-center justify-between">
              <h3 className="font-extrabold text-sm">
                {policyModal === 'PRIVACY' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <button type="button" onClick={() => setPolicyModal(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 text-xs sm:text-sm text-slate-600 space-y-3 leading-relaxed">
              {policyModal === 'PRIVACY' ? (
                <>
                  <p>
                    Abhyudaya 2027 (ISKCON Navi Mumbai / IIYC) collects only essential registration details needed to issue your entry pass, verify attendance at CIDCO Ground, and communicate important event updates.
                  </p>
                  <p>
                    We do not collect Aadhaar numbers or government identity documents. Your QR pass carries only an opaque verification token, never your personal phone or email.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Entry to Abhyudaya 2027 on Saturday, 6 February 2027 (3:00 PM onwards at CIDCO Ground, Kharghar) is free with a valid digital QR pass.
                  </p>
                  <p>
                    Each pass is valid for single entry per participant. Please carry your downloaded QR pass on your phone for smooth gate check-in, prasadam, and kit collection.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
