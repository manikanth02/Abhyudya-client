import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { captureInviteFromUrl, clearSavedInviteCode, getSavedInviteCode } from '../lib/invite';
import { useAuth } from '../context/AuthContext';
import {
  INDIAN_STATES,
  INDIAN_UNION_TERRITORIES,
  getDistrictsForState,
} from '../data/indiaLocations';
import type { EntryPass, User } from '../types';
import { SearchableSelect } from './SearchableSelect';

const STATE_UT_GROUPS = [
  { label: 'States (28)', options: INDIAN_STATES },
  { label: 'Union Territories (8)', options: INDIAN_UNION_TERRITORIES },
] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface RegistrationFlowFormProps {
  role: 'DEVOTEE' | 'SEVA_VOLUNTEER';
  onSuccess: (user: User) => void;
}

export function RegistrationFlowForm({ role, onSuccess }: RegistrationFlowFormProps) {
  const { setSession } = useAuth();

  const [step, setStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');

  const [mobile, setMobile] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [age, setAge] = useState('21');
  const [occupation, setOccupation] = useState<'Student' | 'Working Professional' | 'Other'>(
    'Student'
  );
  const [institution, setInstitution] = useState('');
  const [stateName, setStateName] = useState('');
  const [district, setDistrict] = useState('');
  const [city, setCity] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [consent, setConsent] = useState(true);
  // Explicitly unchecked by default — never silently record a personal pledge
  const [nashaMuktiPledge, setNashaMuktiPledge] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (!EMAIL_REGEX.test(normalizedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setEmail(normalizedEmail);
    setStep(2);
  };

  const handleStateChange = (nextState: string) => {
    setStateName(nextState);
    setDistrict('');
  };

  const availableDistricts = stateName ? getDistrictsForState(stateName) : [];

  const handleCompleteRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const normalizedEmail = email.trim().toLowerCase();
    if (!EMAIL_REGEX.test(normalizedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!stateName) {
      setError('Please select your State / Union Territory.');
      return;
    }
    if (!district) {
      setError('Please select your District.');
      return;
    }
    if (city.trim().length < 2) {
      setError('Please enter your City / Locality.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (role === 'DEVOTEE' && !nashaMuktiPledge) {
      setError('Please accept the Nasha Mukti Personal Pledge to complete your registration.');
      return;
    }
    if (!consent) {
      setError('Please accept the Terms & Privacy Policy.');
      return;
    }

    setLoading(true);
    try {
      const resolvedReferralCode =
        role === 'DEVOTEE' ? captureInviteFromUrl() || getSavedInviteCode() : null;

      const res = await apiFetch<{ user: User; pass: EntryPass | null }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          email: normalizedEmail,
          role,
          fullName: fullName.trim(),
          mobile,
          gender,
          age: Number(age),
          occupation,
          institution,
          city,
          district,
          state: stateName,
          password,
          consentAccepted: consent,
          nashaMuktiPledgeAccepted: nashaMuktiPledge,
          referralCode: resolvedReferralCode,
        }),
      });
      if (role === 'DEVOTEE') {
        clearSavedInviteCode();
      }
      setSession(res.user, res.pass);
      onSuccess(res.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex items-center gap-2 mb-5 text-xs font-bold">
        <button
          type="button"
          onClick={() => {
            if (step === 2) {
              setError(null);
              setStep(1);
            }
          }}
          className={`px-3 py-1 rounded-full transition ${
            step === 1
              ? 'bg-navy-900 text-white cursor-default'
              : 'bg-slate-100 text-navy-900 hover:bg-slate-200'
          }`}
        >
          1. Basic Information
        </button>
        <div className="h-0.5 flex-1 bg-slate-200" />
        <span
          className={`px-3 py-1 rounded-full ${
            step === 2 ? 'bg-navy-900 text-white' : 'bg-slate-100 text-slate-400'
          }`}
        >
          2. Complete Profile
        </span>
      </div>

      {step === 1 ? (
        <form onSubmit={handleStep1Submit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-saffron-500 focus:outline-none text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-saffron-500 focus:outline-none text-sm"
            />
          </div>

          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl font-bold text-white bg-abhyudaya-cta shadow-lg shadow-orange-500/25 hover:opacity-95 transition"
          >
            Continue &rarr;
          </button>
        </form>
      ) : (
        <form onSubmit={handleCompleteRegistration} className="space-y-3.5">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-bold text-slate-700">Email Address *</label>
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setStep(1);
                }}
                className="text-xs font-bold text-royal-600 hover:underline"
              >
                &larr; Edit Basic Info
              </button>
            </div>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-saffron-500 focus:outline-none text-sm bg-slate-50/70"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Mobile Number (10-digit) *
            </label>
            <input
              type="tel"
              required
              maxLength={10}
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="98XXXXXXXX"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-saffron-500 focus:outline-none text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Gender *</label>
              <div className="grid grid-cols-3 gap-1">
                {(['Male', 'Female', 'Other'] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`py-2 rounded-lg text-xs font-bold border transition ${
                      gender === g
                        ? 'bg-navy-900 text-white border-navy-900'
                        : 'bg-white text-slate-600 border-slate-300'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Age * <span className="font-normal text-slate-400">(15–35 rec.)</span>
              </label>
              <input
                type="number"
                required
                min={5}
                max={100}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:border-saffron-500 focus:outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Occupation *</label>
            <div className="grid grid-cols-3 gap-1.5">
              {(['Student', 'Working Professional', 'Other'] as const).map((occ) => (
                <button
                  key={occ}
                  type="button"
                  onClick={() => setOccupation(occ)}
                  className={`py-2 px-1 rounded-lg text-xs font-bold border transition ${
                    occupation === occ
                      ? 'bg-navy-900 text-white border-navy-900'
                      : 'bg-white text-slate-600 border-slate-300'
                  }`}
                >
                  {occ === 'Working Professional' ? 'Working' : occ}
                </button>
              ))}
            </div>
          </div>

          {(occupation === 'Student' || occupation === 'Working Professional') && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {occupation === 'Student' ? 'College Name *' : 'Company Name *'}
              </label>
              <input
                type="text"
                required
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                placeholder={
                  occupation === 'Student'
                    ? 'e.g., Bharati Vidyapeeth, Kharghar'
                    : 'e.g., TCS / Reliance / Self-Employed'
                }
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-saffron-500 focus:outline-none text-sm"
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="reg-state"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                State / Union Territory *
              </label>
              <SearchableSelect
                id="reg-state"
                value={stateName}
                onChange={handleStateChange}
                groups={STATE_UT_GROUPS}
                placeholder="Select State / Union Territory"
                searchPlaceholder="Search state or UT..."
                ariaLabel="State or Union Territory"
              />
            </div>
            <div>
              <label
                htmlFor="reg-district"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                District *
              </label>
              <SearchableSelect
                id="reg-district"
                value={district}
                onChange={setDistrict}
                options={availableDistricts}
                disabled={!stateName}
                placeholder="Select District"
                searchPlaceholder="Search district..."
                ariaLabel="District"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              City / Locality *
            </label>
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g., Kharghar / Panvel"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-saffron-500 focus:outline-none text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Create Password *
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 chars"
                  className="w-full px-3 py-2.5 pr-9 rounded-xl border border-slate-300 focus:border-saffron-500 focus:outline-none text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Confirm Password *
              </label>
              <input
                type={showPass ? 'text' : 'password'}
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:border-saffron-500 focus:outline-none text-sm"
              />
            </div>
          </div>

          {role === 'DEVOTEE' && (
            <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-3 space-y-2">
              <p className="text-[11px] font-bold text-navy-900">
                Abhyudaya registration includes membership in the Nasha Mukti Youth Movement.
              </p>
              <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={nashaMuktiPledge}
                  onChange={(e) => setNashaMuktiPledge(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-saffron-500 focus:ring-saffron-500"
                />
                <span>
                  <strong>Personal Pledge:</strong> I consciously commit to living free from intoxicants and supporting a clear, purposeful life.
                </span>
              </label>
            </div>
          )}

          <label className="flex items-start gap-2.5 text-xs text-slate-600 pt-1 cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 text-saffron-500 focus:ring-saffron-500"
            />
            <span>
              I agree to the Abhyudaya 2027 Terms &amp; Privacy Policy and consent to event updates.
            </span>
          </label>

          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl font-bold text-white bg-abhyudaya-cta shadow-lg shadow-orange-500/25 hover:opacity-95 disabled:opacity-50 transition"
          >
            {loading ? 'Completing Registration...' : 'Complete Registration'}
          </button>
        </form>
      )}
    </>
  );
}
