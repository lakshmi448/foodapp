import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Plus, Minus, Trash2, Star, Clock, ShoppingBag, MapPin, X, HelpCircle, CheckCircle } from 'lucide-react';
import { FoodItem, CartItem, Order, UserState } from '../types';
import { INITIAL_FOOD_ITEMS } from '../data';

interface DashboardViewProps {
  user: UserState;
  onPlaceOrder: (order: Order) => void;
  activeOrder: Order | null;
}

export default function DashboardView({ user, onPlaceOrder, activeOrder }: DashboardViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [address, setAddress] = useState('42 Design Dist, Loft 9, Studio Bloom');
  const [showAddressEdit, setShowAddressEdit] = useState(false);
  const [tempAddress, setTempAddress] = useState(address);
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);

  const categories = ['All', 'Starters', 'Mains', 'Thalis', 'Drinks'];

  // Match and filter food items elegantly
  const filteredFoodItems = useMemo(() => {
    return INITIAL_FOOD_ITEMS.filter((item) => {
      const matchSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchSearch && matchCategory;
    });
  }, [searchTerm, selectedCategory]);

  const handleAddToCart = (item: FoodItem) => {
    setCart((prevCart) => {
      const existing = prevCart.find((ci) => ci.id === item.id);
      if (existing) {
        return prevCart.map((ci) => (ci.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci));
      }
      return [...prevCart, { id: item.id, name: item.name, price: item.price, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((ci) => {
          if (ci.id === id) {
            const newQty = ci.quantity + delta;
            return { ...ci, quantity: newQty };
          }
          return ci;
        })
        .filter((ci) => ci.quantity > 0);
    });
  };

  const handleRemoveItem = (id: string) => {
    setCart((prevCart) => prevCart.filter((ci) => ci.id !== id));
  };

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'MINIMAL') {
      setAppliedPromo('MINIMAL');
      setPromoCode('');
    } else {
      alert('Try promo code: "MINIMAL" for an elegant 15% discount!');
    }
  };

  // Math totals
  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }, [cart]);

  const discount = useMemo(() => {
    if (appliedPromo === 'MINIMAL') {
      return subtotal * 0.15;
    }
    return 0;
  }, [appliedPromo, subtotal]);

  const deliveryFee = subtotal > 0 ? 3.50 : 0;
  const tax = subtotal > 0 ? (subtotal - discount) * 0.08 : 0;
  const total = useMemo(() => {
    return Math.max(0, subtotal - discount + deliveryFee + tax);
  }, [subtotal, discount, deliveryFee, tax]);

  const handleCheckout = () => {
    if (cart.length === 0) return;

    const newOrder: Order = {
      id: `ord_${Math.random().toString(36).substr(2, 9)}`,
      items: [...cart],
      subtotal,
      deliveryFee,
      tax: parseFloat(tax.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
      status: 'placed',
      etaMinutes: 20,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      deliveryAddress: address,
    };

    onPlaceOrder(newOrder);
    setCart([]); // Clear local cart
    setAppliedPromo(null);
  };

  const handleUpdateAddress = () => {
    setAddress(tempAddress);
    setShowAddressEdit(false);
  };

  return (
    <div id="dashboard-view-container" className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-4">
      {/* Prime Left content: Menu exploration */}
      <div id="explore-panel" className="lg:col-span-8 space-y-6">
        
        {/* User Hero Heading Banner */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-3xl border border-neutral-100/80">
          <div>
            <h1 className="text-2xl font-bold font-display tracking-tight text-neutral-900">
              Welcome, {user.username || 'Designer'}
            </h1>
            <p className="text-xs text-neutral-500 mt-1">
              Select clean ingredients and track real-time gourmet fulfillment.
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="p-1 px-3 bg-neutral-100 rounded-full text-xs font-medium text-neutral-600 flex items-center gap-1.5 border border-neutral-100_60">
              <MapPin className="w-3.5 h-3.5" />
              {address.length > 25 ? `${address.substring(0, 25)}...` : address}
            </span>
            <button
              id="btn-edit-address"
              onClick={() => {
                setTempAddress(address);
                setShowAddressEdit(true);
              }}
              className="text-xs text-neutral-900 border-b border-neutral-950 font-semibold cursor-pointer pb-0.5 hover:text-neutral-500 hover:border-neutral-300 transition-all"
            >
              Change
            </button>
          </div>
        </div>

        {/* Address edit popup/dialog modal inline representation */}
        <AnimatePresence>
          {showAddressEdit && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-neutral-50 p-4 border border-neutral-200/50 rounded-2xl space-y-3"
            >
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-700">Refine Address Location</h4>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tempAddress}
                  onChange={(e) => setTempAddress(e.target.value)}
                  className="flex-1 text-sm bg-white border border-neutral-200 p-2 rounded-xl focus:border-neutral-950 focus:outline-none"
                  placeholder="Street address, unit, zip code..."
                />
                <button
                  onClick={handleUpdateAddress}
                  className="bg-neutral-950 text-white text-xs px-4 py-2 rounded-xl font-medium hover:bg-neutral-900 cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  onClick={() => setShowAddressEdit(false)}
                  className="bg-neutral-200 text-neutral-700 text-xs px-3 py-2 rounded-xl font-medium hover:bg-neutral-300 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Search & Categories Minimal Design */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-4 py-2.5 bg-white border border-neutral-200 focus:border-neutral-900 rounded-2xl text-xs sm:text-sm focus:outline-none focus:ring-0 transition-colors"
              placeholder="Search dishes, drinks, ingredients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Scrolling Categories Pill selectors */}
          <div className="flex gap-1.5 overflow-x-auto self-start sm:self-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`py-2 px-4 rounded-full text-xs font-medium cursor-pointer transition-all whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-neutral-950 text-white shadow-sm'
                    : 'bg-white hover:bg-neutral-50 text-neutral-600 border border-neutral-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Items Grid */}
        <div>
          {filteredFoodItems.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-neutral-100">
              <p className="text-sm text-neutral-400 font-mono">No matching culinary design objects.</p>
              <button
                onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
                className="mt-4 text-xs font-semibold border-b border-neutral-950 pb-0.5"
              >
                Reset search queries
              </button>
            </div>
          ) : (
            <div id="grid-food-items" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredFoodItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-white border border-neutral-100 rounded-3xl overflow-hidden hover:shadow-[0_12px_40px_rgba(0,0,0,0.025)] transition-all duration-500 group flex flex-col h-full"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-neutral-50">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md border border-neutral-200/50 rounded-full px-2.5 py-0.5 text-[10px] font-mono font-medium text-neutral-800 flex items-center gap-1">
                        <Star className="w-3 h-3 text-neutral-800 fill-neutral-800" />
                        {item.rating}
                      </div>

                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md border border-neutral-200/50 rounded-full px-2.5 py-0.5 text-[10px] font-mono font-medium text-neutral-800 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-neutral-600" />
                        {item.prepTime}
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Tags */}
                        <div className="flex flex-wrap gap-1 mb-2.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[9px] font-semibold text-neutral-500 tracking-wider uppercase border border-neutral-100 px-1.5 py-0.5 rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <h3 className="text-sm font-semibold text-neutral-900 font-display group-hover:text-neutral-700 transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-xs text-neutral-500 mt-1.5 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 mt-4 border-t border-neutral-50">
                        <span className="text-sm font-bold font-mono text-neutral-900">
                          ${item.price.toFixed(2)}
                        </span>

                        <button
                          id={`add-${item.id}`}
                          onClick={() => handleAddToCart(item)}
                          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-neutral-950 hover:bg-neutral-800 text-white rounded-full text-xs font-semibold cursor-pointer transition-all"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* Right portion: Interactive checkout bag panel */}
      <div id="checkout-panel" className="lg:col-span-4">
        <div className="bg-white border border-neutral-100 rounded-3xl p-6 sticky top-24 space-y-6 shadow-[0_8px_30px_rgb(0,0,0,0.01)]">
          <div className="flex justify-between items-center pb-4 border-b border-neutral-100">
            <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-800 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-neutral-600" />
              Redesigned Bag ({cart.reduce((ac, x) => ac + x.quantity, 0)})
            </h2>
            {cart.length > 0 && (
              <button
                id="btn-clear-cart"
                onClick={() => setCart([])}
                className="text-[10px] text-neutral-400 hover:text-neutral-900 uppercase font-bold tracking-wider cursor-pointer"
              >
                Clear all
              </button>
            )}
          </div>

          {/* Active order notification pill if an order is active */}
          {activeOrder && (
            <div className="bg-neutral-50/80 border border-neutral-200/50 p-3.5 rounded-2xl text-xs space-y-2">
              <div className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-neutral-800 mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-neutral-900">Active Order In Progress</p>
                  <p className="text-neutral-500 text-[11px] mt-0.5">Track your order live in the bottom status panel or the Active tracking drawer.</p>
                </div>
              </div>
            </div>
          )}

          {/* Cart state display */}
          {cart.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="h-10 w-10 mx-auto rounded-full bg-neutral-50 border border-neutral-100 flex items-center justify-center text-neutral-400">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <p className="text-xs text-neutral-400">Your bag is empty. Add minimalist dishes to begin.</p>
              
              {/* Prompt helper to quick-fill bag */}
              <button
                id="btn-quick-fill"
                onClick={() => {
                  handleAddToCart(INITIAL_FOOD_ITEMS[0]);
                  handleAddToCart(INITIAL_FOOD_ITEMS[1]);
                }}
                className="text-[11px] font-semibold text-neutral-900 border-b border-dashed border-neutral-950 pb-0.5 hover:text-neutral-500 cursor-pointer"
              >
                Auto-fill delicious trial combo
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Product items in bag list */}
              <div className="space-y-3 max-h-[240px] overflow-y-auto pr-1">
                {cart.map((ci) => (
                  <div key={ci.id} className="flex justify-between items-center text-xs py-1 border-b border-dotted border-neutral-50 pb-2">
                    <div className="flex-1 min-w-0 pr-2">
                      <p className="font-semibold text-neutral-950 truncate">{ci.name}</p>
                      <p className="text-[10px] text-neutral-400 font-mono">${ci.price.toFixed(2)} each</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5 bg-neutral-50 px-2 py-1 rounded-lg border border-neutral-100_50">
                        <button
                          onClick={() => handleUpdateQuantity(ci.id, -1)}
                          className="hover:text-black cursor-pointer text-neutral-400 p-0.5"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono font-medium text-[11px] w-4 text-center">{ci.quantity}</span>
                        <button
                          onClick={() => handleUpdateQuantity(ci.id, 1)}
                          className="hover:text-black cursor-pointer text-neutral-400 p-0.5"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => handleRemoveItem(ci.id)}
                        className="text-neutral-400 hover:text-red-500 p-1 cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo input field */}
              <div className="pt-2">
                {appliedPromo ? (
                  <div className="bg-green-50/60 border border-green-100 text-green-800 text-[11px] px-3 py-2 rounded-xl flex justify-between items-center font-medium">
                    <span>Code 'MINIMAL' active (15% off)</span>
                    <button onClick={() => setAppliedPromo(null)} className="text-neutral-400 hover:text-neutral-900 cursor-pointer">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      className="flex-1 bg-neutral-50 border border-neutral-100 rounded-xl px-3 py-1.5 text-xs uppercase placeholder:lowercase focus:border-neutral-900 focus:outline-none"
                      placeholder="Enter promo (MINIMAL)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                    />
                    <button
                      onClick={handleApplyPromo}
                      className="bg-neutral-100 text-neutral-800 border border-neutral-200 text-[10px] font-bold px-3 py-1.5 rounded-xl hover:bg-neutral-200 cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                )}
              </div>

              {/* Totals Breakdown */}
              <div className="space-y-1.5 pt-4 border-t border-neutral-100 text-xs">
                <div className="flex justify-between text-neutral-500">
                  <span>Subtotal</span>
                  <span className="font-mono">${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-700 font-medium">
                    <span>Discount (15%)</span>
                    <span className="font-mono">-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-500">
                  <span>Delivery fee</span>
                  <span className="font-mono">${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-500">
                  <span>Est. tax (8%)</span>
                  <span className="font-mono">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-neutral-950 pt-1.5 border-t border-dashed border-neutral-100">
                  <span>Total</span>
                  <span className="font-mono">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Shipping location address visual tracker */}
              <div className="text-[11px] bg-neutral-50 p-3 rounded-2xl flex items-center gap-2 border border-neutral-100">
                <MapPin className="w-3.5 h-3.5 text-neutral-500 flex-shrink-0" />
                <span className="text-neutral-500 truncate">Shipping to: <strong>{address}</strong></span>
              </div>

              {/* Prime checkout submit button */}
              <button
                id="btn-place-order"
                onClick={handleCheckout}
                className="w-full bg-neutral-950 hover:bg-neutral-900 text-white font-semibold py-3 px-4 rounded-xl text-xs sm:text-sm transition-all focus:outline-none cursor-pointer flex justify-center items-center gap-2 shadow-sm"
              >
                <span>Authorize & Place order</span>
                <span className="font-mono font-medium text-xs text-neutral-300">|</span>
                <span className="font-mono text-xs font-semibold">${total.toFixed(2)}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
