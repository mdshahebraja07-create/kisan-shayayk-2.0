import React, { useState } from 'react';
import {
  Lock,
  Mail,
  Key,
  ShieldCheck,
  UserCheck,
  Building2,
  AlertCircle,
  CheckCircle2,
  X,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import {
  authenticateExpert,
  registerNewExpert,
  getAllExperts,
  setCurrentUser,
  DEFAULT_ADMIN
} from '../db/authRepository';
import { ExpertProfile } from '../types/auth';

interface ExpertAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (expert: ExpertProfile) => void;
  onAdminLoginSuccess?: () => void;
}

export const ExpertAuthModal: React.FC<ExpertAuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  onAdminLoginSuccess,
}) => {
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'admin'>('login');
  const [email, setEmail] = useState('gurpreet.singh@pau.edu');
  const [password, setPassword] = useState('kvk@expert2026');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Registration form states
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regTitle, setRegTitle] = useState('Assistant Agronomist');
  const [regInstitution, setRegInstitution] = useState('');
  const [regState, setRegState] = useState('Punjab');
  const [regDistrict, setRegDistrict] = useState('Ludhiana');
  const [regSpecialization, setRegSpecialization] = useState('Foliar Pathology & Plant Disease Management');
  const [regLicense, setRegLicense] = useState('ICAR-EXT-2026-');

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const res = await authenticateExpert(email, password);
      if (res.success && res.expert) {
        setSuccessMessage(`Welcome back, ${res.expert.name}! Access granted.`);
        setTimeout(() => {
          onLoginSuccess(res.expert!);
          onClose();
        }, 600);
      } else {
        setErrorMessage(res.error || 'Authentication failed. Please verify credentials.');
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'Authentication service error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'admin@kisansahayak.gov.in' && (password === 'admin@gov2026' || password === 'kvk@expert2026')) {
      setCurrentUser({ role: 'admin', profile: DEFAULT_ADMIN });
      setSuccessMessage('Administrator session authenticated.');
      setTimeout(() => {
        if (onAdminLoginSuccess) onAdminLoginSuccess();
        onClose();
      }, 500);
    } else {
      setErrorMessage('Invalid administrator credentials.');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim() || !regInstitution.trim()) {
      setErrorMessage('Please fill in all mandatory institutional details.');
      return;
    }

    try {
      const newExpert = registerNewExpert({
        name: regName,
        email: regEmail,
        title: regTitle,
        institution: regInstitution,
        state: regState,
        district: regDistrict,
        specialization: regSpecialization.split(',').map((s) => s.trim()),
        licenseId: regLicense || `ICAR-EXT-${Date.now().toString().slice(-4)}`,
      });

      setSuccessMessage(
        `Registration submitted for ${newExpert.name}. Your account is currently pending verification by the ICAR/KVK Directorate.`
      );
      setAuthMode('login');
      setEmail(newExpert.email);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Registration failed');
    }
  };

  const handleQuickSelectDemoExpert = (expEmail: string) => {
    setEmail(expEmail);
    setPassword('kvk@expert2026');
    setErrorMessage(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-stone-200 animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-stone-900">
                {authMode === 'login'
                  ? 'Agricultural Expert Portal'
                  : authMode === 'register'
                  ? 'Register as Agricultural Scientist'
                  : 'Directorate Admin Login'}
              </h3>
              <p className="text-xs text-stone-500">Authorized personnel only</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switchers */}
        <div className="flex items-center space-x-1 bg-stone-100 p-1 rounded-xl text-xs font-bold text-stone-700">
          <button
            type="button"
            onClick={() => {
              setAuthMode('login');
              setErrorMessage(null);
              setEmail('gurpreet.singh@pau.edu');
            }}
            className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
              authMode === 'login' ? 'bg-amber-600 text-white shadow-xs' : 'hover:text-stone-900'
            }`}
          >
            Expert Login
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode('register');
              setErrorMessage(null);
            }}
            className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
              authMode === 'register' ? 'bg-amber-600 text-white shadow-xs' : 'hover:text-stone-900'
            }`}
          >
            New Registration
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode('admin');
              setErrorMessage(null);
              setEmail('admin@kisansahayak.gov.in');
              setPassword('admin@gov2026');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              authMode === 'admin' ? 'bg-emerald-800 text-white shadow-xs' : 'hover:text-stone-900'
            }`}
          >
            Admin
          </button>
        </div>

        {/* Status Banners */}
        {errorMessage && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-start space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* MODE 1: EXPERT LOGIN */}
        {authMode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-800 block">Institutional Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-3 text-stone-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="scientist@pau.edu or kvk@icar.gov.in"
                  className="w-full pl-9 pr-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-800 block">Password</label>
              <div className="relative">
                <Key className="w-4 h-4 absolute left-3 top-3 text-stone-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-9 pr-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 px-4 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold shadow-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{isLoading ? 'Authenticating...' : 'Sign In as Expert'}</span>
            </button>

            {/* Quick Demo Credentials Switcher */}
            <div className="pt-2 border-t border-stone-100 space-y-1.5">
              <span className="text-[11px] font-bold text-stone-500 block uppercase">
                Demo Expert Accounts (One-Click Test):
              </span>
              <div className="grid grid-cols-1 gap-1 text-[11px]">
                <button
                  type="button"
                  onClick={() => handleQuickSelectDemoExpert('gurpreet.singh@pau.edu')}
                  className="p-1.5 bg-stone-50 hover:bg-stone-100 rounded-lg text-left text-stone-700 font-medium truncate border border-stone-200"
                >
                  <strong>Dr. Gurpreet Singh</strong> · PAU Ludhiana (Plant Pathology)
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickSelectDemoExpert('ananya.sen@cicr.gov.in')}
                  className="p-1.5 bg-stone-50 hover:bg-stone-100 rounded-lg text-left text-stone-700 font-medium truncate border border-stone-200"
                >
                  <strong>Dr. Ananya Sen</strong> · ICAR-CICR Nagpur (Cotton IPM)
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickSelectDemoExpert('ramesh.sharma@kvk.icar.gov.in')}
                  className="p-1.5 bg-stone-50 hover:bg-stone-100 rounded-lg text-left text-stone-700 font-medium truncate border border-stone-200"
                >
                  <strong>Dr. Ramesh Sharma</strong> · KVK Pune (Agronomy)
                </button>
              </div>
            </div>
          </form>
        )}

        {/* MODE 2: NEW EXPERT REGISTRATION */}
        {authMode === 'register' && (
          <form onSubmit={handleRegister} className="space-y-3">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-stone-800 block">Full Name & Honorific</label>
              <input
                type="text"
                required
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="Dr. Rajesh Kumar"
                className="w-full px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-stone-800 block">Official Institutional Email</label>
              <input
                type="email"
                required
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="rajesh.kumar@hau.ac.in"
                className="w-full px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-stone-800 block">Designation / Role</label>
                <input
                  type="text"
                  required
                  value={regTitle}
                  onChange={(e) => setRegTitle(e.target.value)}
                  placeholder="Assistant Professor"
                  className="w-full px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-stone-800 block">ICAR License / ID</label>
                <input
                  type="text"
                  required
                  value={regLicense}
                  onChange={(e) => setRegLicense(e.target.value)}
                  placeholder="ICAR-EXT-2026-XXXX"
                  className="w-full px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-stone-800 block">University / KVK Institution</label>
              <input
                type="text"
                required
                value={regInstitution}
                onChange={(e) => setRegInstitution(e.target.value)}
                placeholder="Chaudhary Charan Singh HAU, Hisar"
                className="w-full px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-stone-800 block">Specialization Areas (comma-separated)</label>
              <input
                type="text"
                required
                value={regSpecialization}
                onChange={(e) => setRegSpecialization(e.target.value)}
                placeholder="Wheat Yellow Rust, Soil Fertility"
                className="w-full px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-2.5 px-4 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer flex items-center justify-center space-x-1.5"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Submit Registration for Verification</span>
            </button>
          </form>
        )}

        {/* MODE 3: ADMIN LOGIN */}
        {authMode === 'admin' && (
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-950 rounded-xl text-xs">
              <p className="font-bold">Directorate Extension Admin Console</p>
              <p className="text-[11px] text-emerald-800">
                Manage expert approvals, oversee unresolved cases, and audit system activities.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-800 block">Admin Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900 font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-800 block">Admin Secret Key</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold shadow-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Enter Directorate Admin Mode</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
