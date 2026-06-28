import React, { useState, useEffect } from 'react';
import { SubscriptionTier } from '../types';
import { X, Check, Calendar, Coffee, CreditCard, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SubscriptionModalProps {
  tier: SubscriptionTier | null;
  isOpen: boolean;
  onClose: () => void;
}

const FREQUENCY_OPTIONS = [
  { id: 'weekly', label: 'Every Week', discount: 0.10, desc: 'For heavy coffee-loving households' },
  { id: 'bi-weekly', label: 'Every 2 Weeks', discount: 0.05, desc: 'Our most popular option for couples' },
  { id: 'monthly', label: 'Every Month', discount: 0, desc: 'Great for steady, slow sippers' }
];

const PREFERENCE_OPTIONS = [
  { id: 'curated', label: 'Master Roast Curator Choice', desc: 'Let our roast master pick seasonal micro-lots for you' },
  { id: 'single-origin', label: 'Single Origins Only', desc: 'Pure light-to-medium roasts focusing on pure terroir notes' },
  { id: 'espresso-blends', label: 'Signature Espresso Blends', desc: 'Darker, high-body selections optimized for espresso extraction' }
];

export default function SubscriptionModal({ tier, isOpen, onClose }: SubscriptionModalProps) {
  const [frequency, setFrequency] = useState('bi-weekly');
  const [preference, setPreference] = useState('curated');
  const [grind, setGrind] = useState('whole-bean');
  const [subscribing, setSubscribing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [cardNumber, setCardNumber] = useState('');

  useEffect(() => {
    if (tier) {
      setFrequency('bi-weekly');
      setPreference('curated');
      setGrind('whole-bean');
      setIsCompleted(false);
    }
  }, [tier]);

  if (!tier || !isOpen) return null;

  const activeFreq = FREQUENCY_OPTIONS.find(f => f.id === frequency) || FREQUENCY_OPTIONS[1];
  const discountedPrice = tier.price * (1 - activeFreq.discount);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribing(true);
    setTimeout(() => {
      setSubscribing(false);
      setIsCompleted(true);
    }, 1500);
  };

  const handleResetAndClose = () => {
    setName('');
    setEmail('');
    setAddress('');
    setCardNumber('');
    setIsCompleted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-aura-surface w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
        >
          {/* Close */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 hover:bg-aura-surface-container rounded-full text-aura-primary transition-all"
          >
            <X size={18} />
          </button>

          {/* Banner */}
          <div className="bg-aura-primary-container text-white p-6 relative shrink-0">
            <span className="text-[10px] tracking-widest uppercase font-bold text-aura-primary-fixed block mb-1">
              Configure Your Subscription
            </span>
            <h3 className="font-serif text-2xl font-bold">{tier.name} Subscription</h3>
            <p className="text-xs text-white/70 mt-1">{tier.subtitle}</p>
          </div>

          <div className="overflow-y-auto p-6 md:p-8 custom-scrollbar flex-1 space-y-6">
            {!isCompleted ? (
              <form onSubmit={handleSubscribe} className="space-y-6">
                {/* 1. Frequency Selection */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-aura-secondary mb-3 flex items-center gap-1.5">
                    <Calendar size={13} /> 1. Shipment Frequency
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {FREQUENCY_OPTIONS.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFrequency(f.id)}
                        className={`text-left p-3 rounded-xl border text-xs flex flex-col justify-between h-24 transition-all ${
                          frequency === f.id
                            ? 'border-aura-primary bg-aura-primary-container text-white shadow-md'
                            : 'border-aura-outline-variant bg-white text-aura-primary hover:border-aura-primary'
                        }`}
                      >
                        <div className="flex justify-between items-center w-full">
                          <span className="font-bold">{f.label}</span>
                          {f.discount > 0 && (
                            <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${frequency === f.id ? 'bg-white/20 text-white' : 'bg-aura-secondary-container text-aura-on-secondary-container'}`}>
                              Save {f.discount * 100}%
                            </span>
                          )}
                        </div>
                        <span className={`text-[10px] leading-snug mt-1 ${frequency === f.id ? 'text-white/80' : 'text-aura-outline'}`}>
                          {f.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Preferences */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-aura-secondary mb-3 flex items-center gap-1.5">
                    <Coffee size={13} /> 2. Roast Preference
                  </h4>
                  <div className="space-y-2.5">
                    {PREFERENCE_OPTIONS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPreference(p.id)}
                        className={`w-full text-left p-3.5 rounded-xl border text-xs flex items-center justify-between transition-all ${
                          preference === p.id
                            ? 'border-aura-primary bg-aura-primary-container text-white shadow-sm'
                            : 'border-aura-outline-variant bg-white text-aura-primary hover:border-aura-primary'
                        }`}
                      >
                        <div className="flex flex-col">
                          <span className="font-bold text-sm">{p.label}</span>
                          <span className={`text-[10px] mt-0.5 ${preference === p.id ? 'text-white/80' : 'text-aura-outline'}`}>
                            {p.desc}
                          </span>
                        </div>
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${preference === p.id ? 'border-white bg-white text-aura-primary' : 'border-aura-outline-variant'}`}>
                          {preference === p.id && <Check size={10} strokeWidth={3} />}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Shipping Details */}
                <div className="pt-4 border-t border-aura-outline-variant/30 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-aura-secondary flex items-center gap-1.5">
                    <CreditCard size={13} /> 3. Dispatch & simulated Billing
                  </h4>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-aura-outline mb-1">Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Darcy Fitzwilliam"
                        className="w-full px-3 py-2 text-xs rounded-lg border border-aura-outline-variant focus:border-aura-primary focus:ring-0 outline-none bg-white text-aura-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-aura-outline mb-1">Email</label>
                      <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="darcy@pemberley.com"
                        className="w-full px-3 py-2 text-xs rounded-lg border border-aura-outline-variant focus:border-aura-primary focus:ring-0 outline-none bg-white text-aura-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-aura-outline mb-1">Shipment Address</label>
                    <input 
                      type="text" 
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="45 Pemberley Grand Park, Derbyshire, NY 10023"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-aura-outline-variant focus:border-aura-primary focus:ring-0 outline-none bg-white text-aura-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-aura-outline mb-1">Payment Card Number</label>
                    <input 
                      type="text" 
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4000 1234 5678 9010"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-aura-outline-variant focus:border-aura-primary focus:ring-0 outline-none bg-white text-aura-primary font-mono"
                    />
                  </div>
                </div>

                {/* Price Display and Submit */}
                <div className="pt-6 border-t border-aura-outline-variant/30 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] text-aura-outline uppercase font-bold block">Recurring Price</span>
                    <span className="font-serif text-2xl font-bold text-aura-primary">
                      ${discountedPrice.toFixed(2)}<span className="text-xs text-aura-outline font-sans">/{activeFreq.label.toLowerCase()}</span>
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={subscribing}
                    className="px-6 py-4 bg-aura-primary hover:bg-aura-primary-container text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    {subscribing ? 'Processing activation...' : `Subscribe with ${activeFreq.label}`}
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="font-serif text-2xl font-bold text-aura-primary">AY Stack Circle Activated!</h3>
                <p className="text-sm text-aura-on-surface-variant mt-2 max-w-sm mx-auto leading-relaxed">
                  Excellent choice! Your recurring delivery plan is confirmed. Welcome to the prestigious AY STACK Coffee Circle.
                </p>

                <div className="w-full bg-white rounded-xl border border-aura-outline-variant/40 p-5 text-left my-8 space-y-3.5 shadow-sm text-xs">
                  <div className="flex justify-between border-b border-aura-outline-variant/10 pb-2 font-bold text-aura-outline uppercase tracking-wider">
                    <span>Active Coffee Subscription Pass</span>
                    <span className="font-mono text-emerald-600">ACTIVE STATUS</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] text-aura-outline uppercase font-bold block">Tier Profile</span>
                      <span className="text-sm font-semibold text-aura-primary">{tier.name}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-aura-outline uppercase font-bold block">Frequency</span>
                      <span className="text-sm font-semibold text-aura-primary">{activeFreq.label}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] text-aura-outline uppercase font-bold block">Blend Type Choice</span>
                      <span className="text-sm font-semibold text-aura-primary capitalize">
                        {preference === 'curated' ? 'Curator Choice' : preference === 'single-origin' ? 'Single Origins' : 'Signature Espresso'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-aura-outline uppercase font-bold block">Recurrent Charge</span>
                      <span className="text-sm font-mono font-bold text-aura-primary">${discountedPrice.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="border-t border-aura-outline-variant/10 pt-3 text-[10px] text-aura-outline leading-normal">
                    The first batch will be roasted and shipped to <strong>{address}</strong> on Monday morning. Notifications will be sent to <strong>{email}</strong>.
                  </div>
                </div>

                <button
                  onClick={handleResetAndClose}
                  className="w-full py-4 bg-aura-primary text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-aura-secondary transition-all"
                >
                  Return to AY Stack Boutique
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
