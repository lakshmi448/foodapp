import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Calendar, Upload, MapPin, LogOut, User, Bike, Sparkles, Navigation, Layers } from 'lucide-react';
import { UserState, Order, FoodEvent, UploadedAsset } from './types';
import { INITIAL_EVENTS, INITIAL_ASSETS } from './data';
import LoginView from './components/LoginView';
import RegisterView from './components/RegisterView';
import DashboardView from './components/DashboardView';
import EventsView from './components/EventsView';
import UploadView from './components/UploadView';
import OrderTracker from './components/OrderTracker';

export default function App() {
  // Navigation states
  const [currentView, setCurrentView] = useState<'login' | 'register' | 'dashboard' | 'events' | 'upload' | 'tracker'>('login');
  
  // User Authentication State
  const [user, setUser] = useState<UserState>(() => {
    const saved = localStorage.getItem('uxre_user');
    return saved ? JSON.parse(saved) : { username: '', email: '', isLoggedIn: false };
  });

  // Food Events State
  const [events, setEvents] = useState<FoodEvent[]>(() => {
    const saved = localStorage.getItem('uxre_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  // Uploaded Assets State
  const [assets, setAssets] = useState<UploadedAsset[]>(() => {
    const saved = localStorage.getItem('uxre_assets');
    return saved ? JSON.parse(saved) : INITIAL_ASSETS;
  });

  // Active Order Tracking State
  const [activeOrder, setActiveOrder] = useState<Order | null>(() => {
    const saved = localStorage.getItem('uxre_active_order');
    return saved ? JSON.parse(saved) : null;
  });

  // Auto-redirect to dashboard if logged in
  useEffect(() => {
    if (user.isLoggedIn && (currentView === 'login' || currentView === 'register')) {
      setCurrentView('dashboard');
    }
  }, [user.isLoggedIn]);

  // Persists states in case browser updates
  useEffect(() => {
    localStorage.setItem('uxre_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('uxre_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('uxre_assets', JSON.stringify(assets));
  }, [assets]);

  useEffect(() => {
    localStorage.setItem('uxre_active_order', JSON.stringify(activeOrder));
  }, [activeOrder]);

  const handleLoginSuccess = (loggedInUser: UserState) => {
    setUser(loggedInUser);
    setCurrentView('dashboard');
  };

  const handleRegisterSuccess = (newUser: UserState) => {
    setUser(newUser);
    setCurrentView('dashboard');
  };

  const handleSignOut = () => {
    setUser({ username: '', email: '', isLoggedIn: false });
    setCurrentView('login');
  };

  const handlePlaceOrder = (order: Order) => {
    setActiveOrder(order);
    setCurrentView('tracker'); // Instantly focus on tracking UI
  };

  const handleUpdateOrderStatus = (status: 'placed' | 'preparing' | 'on_the_way' | 'delivered') => {
    if (!activeOrder) return;
    setActiveOrder({
      ...activeOrder,
      status
    });
  };

  const handleClearOrder = () => {
    setActiveOrder(null);
  };

  const handleToggleRegisterEvent = (id: string) => {
    setEvents((prevEvents) =>
      prevEvents.map((ev) =>
        ev.id === id ? { ...ev, isRegistered: !ev.isRegistered } : ev
      )
    );
  };

  const handleAddAsset = (newAsset: UploadedAsset) => {
    setAssets((prev) => [newAsset, ...prev]);
  };

  const handleDeleteAsset = (id: string) => {
    setAssets((prev) => prev.filter((ass) => ass.id !== id));
  };

  // Helper mapping active tracking text color indicators
  const getTrackerPillInfo = () => {
    if (!activeOrder) return null;
    switch (activeOrder.status) {
      case 'placed': return { text: 'order approved', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' };
      case 'preparing': return { text: 'gourmet prep', color: 'bg-amber-50 text-amber-700 border-amber-200' };
      case 'on_the_way': return { text: 'courier en-route', color: 'bg-teal-50 text-teal-700 border-teal-200 animate-pulse' };
      case 'delivered': return { text: 'meal arrived', color: 'bg-green-50 text-green-700 border-green-200' };
    }
  };

  const trackerPill = getTrackerPillInfo();

  return (
    <div className="min-h-screen bg-[#fafafa] text-neutral-900 selection:bg-neutral-950 selection:text-white flex flex-col justify-between antialiased">
      
      {/* Editorial Sticky Navigation Panel Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo visual redesign token */}
          <div 
            onClick={() => user.isLoggedIn ? setCurrentView('dashboard') : setCurrentView('login')} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="h-8 w-8 rounded-xl bg-neutral-950 flex items-center justify-center text-white font-mono font-bold tracking-tighter text-sm transition-transform group-hover:scale-105">
              U
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest font-extrabold font-display text-neutral-950 flex items-center gap-1.5">
                Redesign UX Studio
              </span>
              <span className="text-[9px] font-mono tracking-wider text-neutral-400 block -mt-0.5 uppercase">
                Minimalist dining experience
              </span>
            </div>
          </div>

          {/* Connected state navigation */}
          {user.isLoggedIn ? (
            <nav className="flex items-center gap-1 sm:gap-4">
              
              {/* Desktop links */}
              <div className="hidden md:flex items-center gap-1">
                <button
                  id="tab-dashboard"
                  onClick={() => setCurrentView('dashboard')}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                    currentView === 'dashboard'
                      ? 'bg-neutral-100 text-neutral-950'
                      : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50'
                  }`}
                >
                  Dashboard
                </button>

                <button
                  id="tab-events"
                  onClick={() => setCurrentView('events')}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                    currentView === 'events'
                      ? 'bg-neutral-100 text-neutral-950'
                      : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50'
                  }`}
                >
                  Events
                </button>

                <button
                  id="tab-upload"
                  onClick={() => setCurrentView('upload')}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                    currentView === 'upload'
                      ? 'bg-neutral-100 text-neutral-950'
                      : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50'
                  }`}
                >
                  Upload Section
                </button>
              </div>

              {/* Order Status Pill (Answers tracking request intuitively in all navigation tabs) */}
              {activeOrder && (
                <button
                  id="nav-tracker-indicator"
                  onClick={() => setCurrentView('tracker')}
                  className={`flex items-center gap-1.5 py-1.5 px-3 rounded-full border text-[10px] font-bold uppercase tracking-wider transition-transform hover:scale-103 cursor-pointer ${trackerPill?.color} ${
                    currentView === 'tracker' ? 'ring-2 ring-neutral-950 ring-offset-2' : ''
                  }`}
                >
                  <Bike className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Order Tracking:</span>
                  <span>{trackerPill?.text}</span>
                </button>
              )}

              {/* Active tracker link if order exists but tab is not tracker */}
              {!activeOrder && (
                <button
                  id="tab-tracker-empty"
                  onClick={() => setCurrentView('tracker')}
                  className={`md:hidden flex items-center gap-1 p-2 rounded-xl text-neutral-500 ${
                    currentView === 'tracker' ? 'bg-neutral-100 text-neutral-950' : ''
                  }`}
                  title="Tracker map"
                >
                  <Navigation className="w-4 h-4" />
                </button>
              )}

              {/* User logout controls */}
              <div className="flex items-center gap-2.5 pl-2 sm:pl-4 border-l border-neutral-200">
                <div className="hidden lg:block text-right">
                  <p className="text-[9px] font-mono tracking-wider text-neutral-400 capitalize">Logged Profile</p>
                  <p className="text-xs font-bold text-neutral-800 font-display -mt-0.5">{user.username}</p>
                </div>
                <button
                  id="btn-sign-out"
                  onClick={handleSignOut}
                  className="p-2 sm:px-3 sm:py-2 bg-neutral-50 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all text-neutral-500 flex items-center gap-1.5 cursor-pointer text-xs font-semibold uppercase tracking-wider border border-neutral-100"
                  title="Log out redesign session"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Exit</span>
                </button>
              </div>

            </nav>
          ) : (
            <div className="flex gap-4 text-xs font-bold uppercase tracking-wider">
              {currentView === 'register' ? (
                <button
                  onClick={() => setCurrentView('login')}
                  className="text-neutral-900 border-b border-neutral-950 pb-0.5 cursor-pointer"
                >
                  Access Account
                </button>
              ) : (
                <button
                  onClick={() => setCurrentView('register')}
                  className="text-neutral-800 hover:text-black cursor-pointer"
                >
                  Create account
                </button>
              )}
            </div>
          )}

        </div>
      </header>

      {/* Mobile-only Persistent Bottom Navigation (Ensures amazing responsive controls) */}
      {user.isLoggedIn && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-100 px-4 py-3 z-40 shadow-xl flex justify-around">
          <button
            onClick={() => setCurrentView('dashboard')}
            className={`flex flex-col items-center gap-1 ${currentView === 'dashboard' ? 'text-neutral-950' : 'text-neutral-400'}`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="text-[10px] uppercase tracking-wider font-semibold">Menus</span>
          </button>
          
          <button
            onClick={() => setCurrentView('events')}
            className={`flex flex-col items-center gap-1 ${currentView === 'events' ? 'text-neutral-950' : 'text-neutral-400'}`}
          >
            <Calendar className="w-4 h-4" />
            <span className="text-[10px] uppercase tracking-wider font-semibold">Events</span>
          </button>

          <button
            onClick={() => setCurrentView('upload')}
            className={`flex flex-col items-center gap-1 ${currentView === 'upload' ? 'text-neutral-950' : 'text-neutral-400'}`}
          >
            <Upload className="w-4 h-4" />
            <span className="text-[10px] uppercase tracking-wider font-semibold">Upload</span>
          </button>

          <button
            onClick={() => setCurrentView('tracker')}
            className={`flex flex-col items-center gap-1 ${currentView === 'tracker' ? 'text-neutral-950' : 'text-neutral-400'} relative`}
          >
            <Bike className="w-4 h-4" />
            {activeOrder && (
              <span className="absolute top-0 right-1 h-1.5 w-1.5 bg-red-500 rounded-full animate-ping" />
            )}
            <span className="text-[10px] uppercase tracking-wider font-semibold">Tracking</span>
          </button>
        </div>
      )}

      {/* Primary Workspace Stage */}
      <main id="primary-stage" className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full pb-24 md:pb-12">
        <AnimatePresence mode="wait">
          {currentView === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <LoginView
                onLoginSuccess={handleLoginSuccess}
                onNavigateToRegister={() => setCurrentView('register')}
              />
            </motion.div>
          )}

          {currentView === 'register' && (
            <motion.div
              key="register"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <RegisterView
                onRegisterSuccess={handleRegisterSuccess}
                onNavigateToLogin={() => setCurrentView('login')}
              />
            </motion.div>
          )}

          {currentView === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <DashboardView
                user={user}
                onPlaceOrder={handlePlaceOrder}
                activeOrder={activeOrder}
              />
            </motion.div>
          )}

          {currentView === 'events' && (
            <motion.div
              key="events"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <EventsView
                events={events}
                onToggleRegisterEvent={handleToggleRegisterEvent}
              />
            </motion.div>
          )}

          {currentView === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <UploadView
                assets={assets}
                onAddAsset={handleAddAsset}
                onDeleteAsset={handleDeleteAsset}
              />
            </motion.div>
          )}

          {currentView === 'tracker' && (
            <motion.div
              key="tracker"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <OrderTracker
                order={activeOrder}
                onUpdateOrderStatus={handleUpdateOrderStatus}
                onClearOrder={handleClearOrder}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Premium Design Case Study Footer Statement */}
      <footer className="bg-[#f5f5f5] border-t border-neutral-200/50 py-8 text-xs text-neutral-500 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="space-y-1 text-center md:text-left">
              <p className="font-semibold text-neutral-800">EXPERIENCED MEAL FLOW SYSTEM (Redesign Redraw Version)</p>
              <p className="text-[11px] text-neutral-400">Light aesthetic prototype showcasing intuitive cart staging and interactive spatial vector tracking maps.</p>
            </div>
            <div className="flex gap-4 text-[10px] font-mono tracking-wider uppercase text-neutral-400">
              <span>EST. 2026</span>
              <span>•</span>
              <span>100% CLEAN STACKS</span>
              <span>•</span>
              <span>NO INFRA CLUTTER</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
