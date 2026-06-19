import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { UserState } from '../types';

interface LoginViewProps {
  onLoginSuccess: (user: UserState) => void;
  onNavigateToRegister: () => void;
}

export default function LoginView({ onLoginSuccess, onNavigateToRegister }: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email address');
      return;
    }
    if (!password) {
      setError('Please enter your password');
      return;
    }

    setIsLoading(true);
    // Simulate speedier custom authentication UX response
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      setTimeout(() => {
        onLoginSuccess({
          username: email.split('@')[0] || 'Aesthetic Designer',
          email: email,
          isLoggedIn: true,
        });
      }, 800);
    }, 1000);
  };

  const handleDemoLogin = () => {
    setEmail('designer@uxredesign.co');
    setPassword('minimalist2026');
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      setTimeout(() => {
        onLoginSuccess({
          username: 'Guest Designer',
          email: 'designer@uxredesign.co',
          isLoggedIn: true,
        });
      }, 800);
    }, 900);
  };

  return (
    <div id="login-view-container" className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-md w-full"
      >
        {/* UX Redesign Branding Header */}
        <div className="text-center mb-8">
          <motion.div 
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-100 border border-neutral-200/60 rounded-full text-[11px] font-medium text-neutral-600 tracking-wider uppercase mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-neutral-500" />
            UX Redesign Phase 1.0 (Active Live)
          </motion.div>
          <h2 className="text-3xl font-bold font-display tracking-tight text-neutral-900">
            Welcome back
          </h2>
          <p className="mt-2 text-sm text-neutral-500 font-sans">
            Minimalist aesthetic & fast meal fulfillment
          </p>
        </div>

        {/* Card Component */}
        <div id="login-card" className="bg-white border border-neutral-100 rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.015)] backdrop-blur-md">
          {isSuccess ? (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-10"
            >
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-neutral-50 border border-neutral-100 mb-4">
                <CheckCircle2 className="h-6 w-6 text-neutral-800" />
              </div>
              <p className="text-sm font-medium text-neutral-900 tracking-tight font-display">Authentication Approved</p>
              <p className="text-xs text-neutral-500 mt-1">Deploying interactive redrawn workspace...</p>
            </motion.div>
          ) : (
            <form className="space-y-6" onSubmit={handleLogin}>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50/60 border border-red-100 text-red-700 text-xs py-3 px-4 rounded-xl font-medium"
                >
                  {error}
                </motion.div>
              )}

              <div className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-neutral-700 uppercase tracking-widest mb-2">
                    Email Structure
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="text"
                      className="block w-full pl-10 pr-4 py-3 bg-neutral-50 hover:bg-neutral-50/50 focus:bg-white border border-neutral-200/80 focus:border-neutral-900 rounded-xl text-sm transition-all focus:outline-none"
                      placeholder="e.g. designer@uxredesign.co"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label htmlFor="password" className="block text-xs font-semibold text-neutral-700 uppercase tracking-widest">
                      Access Key (Password)
                    </label>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      className="block w-full pl-10 pr-4 py-3 bg-neutral-50 hover:bg-neutral-50/50 focus:bg-white border border-neutral-200/80 focus:border-neutral-900 rounded-xl text-sm transition-all focus:outline-none"
                      placeholder="Enter credentials..."
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
                </div>
              </div>

              <div>
                <button
                  id="btn-login"
                  type="submit"
                  disabled={isLoading}
                  className="relative group w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl text-sm font-medium text-white bg-neutral-950 hover:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neutral-950 transition-all cursor-pointer disabled:opacity-50"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Verifying Interface Credentials...
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 font-display">
                      Enter Dashboard
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Divider with Subtle Wording layout */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-neutral-100" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-white text-neutral-400 font-mono tracking-wider uppercase">OR PREVIEW</span>
            </div>
          </div>

          {/* Quick Demo Access Trigger */}
          <button
            id="btn-demo-login"
            onClick={handleDemoLogin}
            disabled={isLoading || isSuccess}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-dashed border-neutral-200 hover:border-neutral-900 bg-neutral-50/40 hover:bg-neutral-50 text-neutral-800 text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-neutral-600 animate-pulse" />
            Auto-fill Designer Demo
          </button>
        </div>

        {/* Footer switch view context */}
        <p className="mt-6 text-center text-xs text-neutral-500">
          Not part of the redesign workspace?{' '}
          <button
            id="link-switch-register"
            onClick={onNavigateToRegister}
            className="font-semibold text-neutral-900 hover:underline focus:outline-none cursor-pointer"
          >
            Create redesigned account
          </button>
        </p>
      </motion.div>
    </div>
  );
}
