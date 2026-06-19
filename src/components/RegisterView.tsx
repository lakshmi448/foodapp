import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, ArrowRight, CornerDownLeft, Sparkles, CheckCircle2 } from 'lucide-react';
import { UserState } from '../types';

interface RegisterViewProps {
  onRegisterSuccess: (user: UserState) => void;
  onNavigateToLogin: () => void;
}

export default function RegisterView({ onRegisterSuccess, onNavigateToLogin }: RegisterViewProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [preferences, setPreferences] = useState('All Goodies');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName) {
      setError('Please provide your name');
      return;
    }
    if (!email) {
      setError('Please provide an email address');
      return;
    }
    if (!password) {
      setError('Please configure a strong password');
      return;
    }

    setIsLoading(true);

    // Simulate premium account creation
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      setTimeout(() => {
        onRegisterSuccess({
          username: fullName,
          email: email,
          isLoggedIn: true
        });
      }, 700);
    }, 1200);
  };

  const dietOptions = [
    { id: 'all', label: 'All Goodies' },
    { id: 'veg', label: 'Vegan / Plant based' },
    { id: 'gf', label: 'Gluten Conscious' },
    { id: 'keto', label: 'High Protein / Paleo' }
  ];

  return (
    <div id="register-view-container" className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-8">
          <button
            id="btn-back-to-login"
            onClick={onNavigateToLogin}
            className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-neutral-900 transition-colors text-xs font-medium uppercase tracking-wider mb-3 cursor-pointer"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
            Back to login portal
          </button>
          <h2 className="text-3xl font-bold font-display tracking-tight text-neutral-900">
            Create Profile
          </h2>
          <p className="mt-1.5 text-sm text-neutral-500 font-sans">
            Tailor-made minimalist gastronomy delivery
          </p>
        </div>

        <div id="register-card" className="bg-white border border-neutral-100 rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.015)] backdrop-blur-md">
          {isSuccess ? (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-10"
            >
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-neutral-50 border border-neutral-100 mb-4 animate-bounce">
                <CheckCircle2 className="h-6 w-6 text-neutral-800" />
              </div>
              <p className="text-sm font-semibold text-neutral-900 font-display">Account Synchronized!</p>
              <p className="text-xs text-neutral-500 mt-1">Configuring personalized dining UI boards...</p>
            </motion.div>
          ) : (
            <form className="space-y-5" onSubmit={handleRegister}>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50/65 border border-red-100 text-red-700 text-xs py-2.5 px-4 rounded-xl font-medium"
                >
                  {error}
                </motion.div>
              )}

              <div className="space-y-3.5">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold text-neutral-700 uppercase tracking-widest mb-1.5">
                    Your Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      className="block w-full pl-10 pr-4 py-2.5 bg-neutral-50 hover:bg-neutral-50/50 focus:bg-white border border-neutral-200/80 focus:border-neutral-900 rounded-xl text-sm transition-all focus:outline-none"
                      placeholder="e.g. Maya Sterling"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-email" className="block text-xs font-semibold text-neutral-700 uppercase tracking-widest mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="reg-email"
                      name="reg-email"
                      type="email"
                      className="block w-full pl-10 pr-4 py-2.5 bg-neutral-50 hover:bg-neutral-50/50 focus:bg-white border border-neutral-200/80 focus:border-neutral-900 rounded-xl text-sm transition-all focus:outline-none"
                      placeholder="e.g. maya@uxdesign.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-password" className="block text-xs font-semibold text-neutral-700 uppercase tracking-widest mb-1.5">
                    Configure Access Key
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      id="reg-password"
                      name="reg-password"
                      type="password"
                      className="block w-full pl-10 pr-4 py-2.5 bg-neutral-50 hover:bg-neutral-50/50 focus:bg-white border border-neutral-200/80 focus:border-neutral-900 rounded-xl text-sm transition-all focus:outline-none"
                      placeholder="Min. 8 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
                </div>

                {/* Dietary Segment Selection (Adds rich customization/interactive UX feel) */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-widest mb-2">
                    Dietary Customization
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {dietOptions.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPreferences(opt.label)}
                        className={`text-left p-2.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                          preferences === opt.label
                            ? 'border-neutral-900 bg-neutral-950 text-white shadow-sm'
                            : 'border-neutral-100 bg-neutral-50 hover:bg-neutral-100/50 text-neutral-600'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  id="btn-register-submit"
                  type="submit"
                  disabled={isLoading}
                  className="relative group w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl text-sm font-semibold text-white bg-neutral-950 hover:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neutral-950 transition-all cursor-pointer"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Creating Interface Profile...
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 font-display">
                      Register & Log In
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
