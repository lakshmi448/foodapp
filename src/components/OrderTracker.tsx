import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChefHat, Bike, Check, MapPin, Sparkles, Navigation, Clock, ShieldCheck, ArrowRight, Play } from 'lucide-react';
import { Order } from '../types';

interface OrderTrackerProps {
  order: Order | null;
  onUpdateOrderStatus: (status: 'placed' | 'preparing' | 'on_the_way' | 'delivered') => void;
  onClearOrder: () => void;
}

export default function OrderTracker({ order, onUpdateOrderStatus, onClearOrder }: OrderTrackerProps) {
  const [courierPosition, setCourierPosition] = useState({ x: 30, y: 70 });
  const [simulationTick, setSimulationTick] = useState(0);

  // Status mapping
  const statuses: { id: 'placed' | 'preparing' | 'on_the_way' | 'delivered'; label: string; description: string; icon: any }[] = [
    {
      id: 'placed',
      label: 'Order Approved',
      description: 'Synchronized with our culinary lab rosters.',
      icon: ShieldCheck
    },
    {
      id: 'preparing',
      label: 'Culinary Assembly',
      description: 'Gourmet masters crafting organic components.',
      icon: ChefHat
    },
    {
      id: 'on_the_way',
      label: 'Eco dispatch',
      description: 'Transit via quiet-emission electric custom bike.',
      icon: Bike
    },
    {
      id: 'delivered',
      label: 'Delivery Fulfilled',
      description: 'Safely dropped off in beautiful eco packaging.',
      icon: Check
    }
  ];

  const getActiveIndex = () => {
    if (!order) return -1;
    return statuses.findIndex((s) => s.id === order.status);
  };

  const activeIndex = getActiveIndex();

  // Progress percentage calculation
  const getProgressPercentage = () => {
    if (activeIndex === -1) return 0;
    return (activeIndex / (statuses.length - 1)) * 100;
  };

  // Simulate courier movement based on step status
  useEffect(() => {
    if (!order) return;
    
    let interval: NodeJS.Timeout;

    if (order.status === 'on_the_way') {
      // Animate courier back and forth dynamically on the mock vector path
      interval = setInterval(() => {
        setSimulationTick((prev) => {
          const next = prev + 1;
          const progress = (next % 40) / 40; // 0 to 1 loop
          
          // Path coordinates interpolation: from restaurant (30,70) to customer (85,35)
          const startX = 30;
          const endX = 85;
          const startY = 75;
          const endY = 25;
          
          setCourierPosition({
            x: startX + (endX - startX) * progress,
            y: startY + (endY - startY) * progress
          });
          return next;
        });
      }, 300);
    } else if (order.status === 'delivered') {
      setCourierPosition({ x: 85, y: 25 });
    } else if (order.status === 'preparing') {
      setCourierPosition({ x: 30, y: 75 });
    } else {
      setCourierPosition({ x: 20, y: 80 });
    }

    return () => clearInterval(interval);
  }, [order?.status]);

  const handleSimulateNextStep = () => {
    if (!order) return;
    if (order.status === 'placed') {
      onUpdateOrderStatus('preparing');
    } else if (order.status === 'preparing') {
      onUpdateOrderStatus('on_the_way');
    } else if (order.status === 'on_the_way') {
      onUpdateOrderStatus('delivered');
    }
  };

  const handleResetSimulation = () => {
    if (!order) return;
    onUpdateOrderStatus('placed');
  };

  return (
    <div id="order-tracker-container" className="py-4 space-y-8">
      {/* Editorial Intro */}
      <div className="max-w-xl">
        <span className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-100 border border-neutral-200/60 rounded-full text-[11px] font-medium text-neutral-600 tracking-wider uppercase mb-3 text-left">
          <Navigation className="w-3.5 h-3.5 text-neutral-500 animate-pulse" />
          Synchronous Fulfilment Tracker
        </span>
        <h1 className="text-3xl font-extrabold font-display tracking-tight text-neutral-900">
          Intuitive Tracking Core
        </h1>
        <p className="text-sm text-neutral-500 mt-1.5 leading-relaxed">
          Experience our simplified visual queue. Accelerate the delivery simulation steps using our designers controls to inspect how states morph in real-time.
        </p>
      </div>

      {!order ? (
        <div className="bg-white border border-neutral-100 rounded-3xl p-12 text-center max-w-2xl mx-auto space-y-5 shadow-sm">
          <div className="p-4 bg-neutral-50 rounded-full w-16 h-16 mx-auto border border-neutral-100 flex items-center justify-center text-neutral-400">
            <Bike className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-base font-bold text-neutral-900 font-display">No Dispatch Active</h3>
            <p className="text-xs text-neutral-500 max-w-sm mx-auto">
              Please visit the redesigned Dashboard and place a mock fresh culinary order from your bag file!
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left panel: Horizontal Progress bar and Stepper Statuses */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-neutral-100 space-y-8">
            
            {/* Header info meta */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-5 border-b border-neutral-100 text-xs">
              <div>
                <p className="text-neutral-400 uppercase tracking-widest font-bold">REDE_CODE</p>
                <p className="font-mono font-bold text-sm text-neutral-900 mt-1">{order.id}</p>
              </div>

              <div>
                <p className="text-neutral-400 uppercase tracking-widest font-bold text-right sm:text-left">ESTIMATED COURIER ARRIVAL</p>
                <p className="font-display font-medium text-right sm:text-left text-sm text-neutral-900 mt-1 flex items-center gap-1.5 justify-end sm:justify-start">
                  <Clock className="w-4 h-4 text-neutral-600" />
                  {order.status === 'delivered' ? 'ARRIVED' : `${order.status === 'on_the_way' ? '4-8 min' : '15-20 min'}`}
                </p>
              </div>
            </div>

            {/* Stepper Steps UI */}
            <div className="relative pl-8 space-y-8">
              
              {/* Stepper timeline line background */}
              <div className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-neutral-100">
                {/* Active stepper progress line fill */}
                <div
                  className="w-full bg-neutral-950 transition-all duration-700 ease-out"
                  style={{ height: `${getProgressPercentage()}%` }}
                />
              </div>

              {statuses.map((step, index) => {
                const isCompleted = index < activeIndex;
                const isActive = index === activeIndex;
                const StepIcon = step.icon;

                return (
                  <div key={step.id} className="relative flex gap-4 text-xs items-start">
                    
                    {/* Circle icon frame */}
                    <div
                      className={`absolute -left-[30px] z-10 w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all ${
                        isCompleted
                          ? 'bg-neutral-950 border-neutral-950 text-white'
                          : isActive
                          ? 'bg-white border-neutral-950 text-neutral-950 shadow-[0_0_0_4px_rgba(0,0,0,0.05)]'
                          : 'bg-white border-neutral-200 text-neutral-400'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-4 h-4 stroke-[3]" />
                      ) : (
                        <StepIcon className="w-4 h-4" />
                      )}
                    </div>

                    {/* Step descriptions */}
                    <div className="ml-4 pt-1 flex-1">
                      <h3
                        className={`font-semibold font-display transition-colors ${
                          isActive ? 'text-neutral-950 text-sm' : isCompleted ? 'text-neutral-800' : 'text-neutral-400'
                        }`}
                      >
                        {step.label}
                      </h3>
                      <p className={`text-[11px] mt-0.5 leading-relaxed ${isActive ? 'text-neutral-500' : 'text-neutral-400'}`}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Simulated designer testing cockpit block */}
            <div className="pt-4 border-t border-neutral-100 space-y-3.5">
              <h4 className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest font-mono">
                Interactive Redesign Sandbox controls:
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {order.status !== 'delivered' ? (
                  <button
                    id="btn-simulate-next"
                    onClick={handleSimulateNextStep}
                    className="flex-1 min-w-[150px] bg-neutral-950 hover:bg-neutral-900 text-white text-xs font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Simulate next phase
                  </button>
                ) : (
                  <div className="bg-neutral-50 border border-neutral-200 p-3.5 rounded-2xl flex-1 text-center font-semibold text-neutral-800 text-xs">
                    🎉 Test Simulation Completed!
                  </div>
                )}

                <button
                  id="btn-simulate-reset"
                  onClick={handleResetSimulation}
                  className="bg-white hover:bg-neutral-50 border border-neutral-200 text-neutral-800 text-xs font-bold py-3 px-4 rounded-xl cursor-pointer transition-colors"
                >
                  Restart cycle
                </button>
                
                <button
                  id="btn-clear-order"
                  onClick={onClearOrder}
                  className="bg-red-50 hover:bg-red-100/60 text-red-700 text-xs font-bold py-3 px-4 rounded-xl cursor-pointer transition-colors"
                >
                  Clear order
                </button>
              </div>
            </div>

          </div>

          {/* Right panel: Static high-contrast Minimal Vector Map */}
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-neutral-100 space-y-4 flex flex-col justify-between">
            <div className="space-y-1">
              <h3 className="text-xs font-bold text-neutral-700 uppercase tracking-wider font-mono">
                Visual coordinate tracking
              </h3>
              <p className="text-[11px] text-neutral-400">
                Line vectors mapping transit path between lab and dispatch coordinates.
              </p>
            </div>

            {/* Custom Interactive Mock Map Canvas Grid */}
            <div className="relative aspect-square w-full bg-neutral-50 rounded-2.5xl overflow-hidden border border-neutral-200/50 p-4">
              
              {/* Minimal SVG map lines path */}
              <svg className="absolute inset-0 w-full h-full text-neutral-200" strokeWidth="1.5" stroke="currentColor" fill="none">
                {/* Secondary street grid coordinates */}
                <line x1="10%" y1="0%" x2="10%" y2="100%" strokeDasharray="4 4" />
                <line x1="40%" y1="0%" x2="40%" y2="100%" strokeDasharray="4 4" />
                <line x1="70%" y1="0%" x2="70%" y2="100%" strokeDasharray="4 4" />
                
                <line x1="0%" y1="20%" x2="100%" y2="20%" strokeDasharray="4 4" />
                <line x1="0%" y1="50%" x2="100%" y2="50%" strokeDasharray="4 4" />
                <line x1="0%" y1="80%" x2="100%" y2="80%" strokeDasharray="4 4" />

                {/* Primary vector road connection link */}
                <path d="M 30,75 C 50,85 65,45 85,25" className="text-neutral-300 stroke-[3]" />
              </svg>

              {/* Start landmark: Redesigned Kitchen facility */}
              <div className="absolute left-[30%] top-[75%] -translate-x-1/2 -translate-y-1/2 text-center group">
                <div className="h-7 w-7 rounded-full bg-white border-2 border-neutral-900 flex items-center justify-center text-neutral-900 shadow-sm">
                  <ChefHat className="w-3.5 h-3.5" />
                </div>
                <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-neutral-950 text-white text-[9px] px-1.5 py-0.5 rounded font-medium whitespace-nowrap shadow-md opacity-70">
                  Kitchen Lab
                </div>
              </div>

              {/* End landmark: Customer Delivery Location */}
              <div className="absolute left-[85%] top-[25%] -translate-x-1/2 -translate-y-1/2 text-center">
                <div className="h-7 w-7 rounded-full bg-white border-2 border-neutral-900 flex items-center justify-center text-neutral-900 shadow-sm animate-pulse">
                  <MapPin className="w-3.5 h-3.5 text-neutral-950" />
                </div>
                <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-neutral-950 text-white text-[9px] px-1.5 py-0.5 rounded font-medium whitespace-nowrap shadow-md opacity-70">
                  You
                </div>
              </div>

              {/* Animated courier representing real position */}
              {order.status !== 'placed' && order.status !== 'preparing' && (
                <div
                  className="absolute pointer-events-none transition-all duration-300 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${courierPosition.x}%`, top: `${courierPosition.y}%` }}
                >
                  <div className="h-9 w-9 rounded-full bg-neutral-950 border border-neutral-800 text-white flex items-center justify-center shadow-lg relative">
                    <Bike className="w-4 h-4 animate-bounce" />
                    
                    {/* Small dot tracking circle */}
                    <div className="absolute -top-1 -right-1 bg-neutral-950 text-white font-mono text-[9px] px-1 py-0.2 rounded-full font-bold border border-white">
                      GPS
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Ordered receipt summaries list */}
            <div className="bg-neutral-50 p-4 border border-neutral-100 rounded-2xl text-xs space-y-2">
              <h4 className="font-bold text-neutral-900 font-display">Transit Overview:</h4>
              <div className="max-h-[110px] overflow-y-auto pr-1">
                {order.items.map((it) => (
                  <div key={it.id} className="flex justify-between text-neutral-600 text-[11px] py-1 border-b border-neutral-100">
                    <span>{it.name} (x{it.quantity})</span>
                    <span className="font-mono">${(it.price * it.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}
    </div>
  );
}
