import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Minus, Plus, Trash2, ShoppingBag, CreditCard, ChevronRight, CheckCircle2, Package } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

type Step = 'cart' | 'shipping' | 'success';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemove, onClear }: CartDrawerProps) {
  const [currentStep, setCurrentStep] = useState<Step>('cart');
  const [shippingName, setShippingName] = useState('');
  const [shippingEmail, setShippingEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = cartItems.reduce((acc, curr) => {
    // Basic weight additions
    const sizeMultiplier = curr.selectedSize === '500g' ? 12.00 : curr.selectedSize === '1kg' ? 25.50 : 0;
    return acc + (curr.item.price + sizeMultiplier) * curr.quantity;
  }, 0);

  const estimatedTax = subtotal * 0.08; // 8% sales tax
  const shippingFee = subtotal > 50 || subtotal === 0 ? 0 : 5.99;
  const grandTotal = subtotal + estimatedTax + shippingFee;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingName || !shippingEmail || !shippingAddress || !cardNumber) {
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setCurrentStep('success');
    }, 1500);
  };

  const handleResetAndClose = () => {
    onClear();
    setCurrentStep('cart');
    // Clear forms
    setShippingName('');
    setShippingEmail('');
    setShippingAddress('');
    setCardNumber('');
    setCardExpiry('');
    setCardCvv('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop overlay */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        />

        {/* Drawer container */}
        <div className="absolute inset-y-0 right-0 max-w-full flex">
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="w-screen max-w-md bg-aura-surface border-l border-aura-outline-variant shadow-2xl flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-6 border-b border-aura-outline-variant/30 flex justify-between items-center bg-white">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-aura-secondary" />
                <h3 className="font-serif text-xl font-bold text-aura-primary">Your Coffee Bag</h3>
                <span className="bg-aura-secondary/10 text-aura-secondary text-xs px-2.5 py-0.5 rounded-full font-bold">
                  {cartItems.reduce((acc, c) => acc + c.quantity, 0)}
                </span>
              </div>
              <button 
                onClick={onClose}
                className="p-1 rounded-full hover:bg-aura-surface-container text-aura-primary transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Main Interactive Stage */}
            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
              {currentStep === 'cart' && (
                <>
                  {cartItems.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-20">
                      <ShoppingBag size={48} className="text-aura-outline opacity-40 mb-4" />
                      <h4 className="font-serif text-lg font-bold text-aura-primary mb-2">Your bag is empty</h4>
                      <p className="text-sm text-aura-on-surface-variant max-w-xs mb-8">
                        Explore our single origins and bespoke blends to start your sensory journey.
                      </p>
                      <button 
                        onClick={onClose}
                        className="px-6 py-3 bg-aura-primary text-white text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-aura-secondary transition-all"
                      >
                        Explore Collection
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {cartItems.map((cartItem) => {
                        const baseWithAdditions = cartItem.item.price + (cartItem.selectedSize === '500g' ? 12 : cartItem.selectedSize === '1kg' ? 25.5 : 0);
                        const itemTotal = baseWithAdditions * cartItem.quantity;

                        return (
                          <motion.div 
                            key={cartItem.id}
                            layout
                            className="flex gap-4 p-4 bg-white rounded-xl border border-aura-outline-variant/30 shadow-sm"
                          >
                            <img 
                              src={cartItem.item.image} 
                              alt={cartItem.item.name} 
                              className="w-20 h-20 rounded-lg object-cover bg-aura-surface-container"
                              referrerPolicy="no-referrer"
                            />
                            <div className="flex-1 flex flex-col justify-between">
                              <div>
                                <div className="flex justify-between items-start">
                                  <h4 className="font-serif text-base font-bold text-aura-primary">
                                    {cartItem.item.name}
                                  </h4>
                                  <button 
                                    onClick={() => onRemove(cartItem.id)}
                                    className="text-aura-outline hover:text-aura-error transition-colors p-1"
                                    title="Remove item"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                                <p className="text-[10px] text-aura-outline uppercase font-bold tracking-wider mt-1">
                                  {cartItem.selectedGrind} • {cartItem.selectedSize}
                                </p>
                              </div>

                              <div className="flex justify-between items-center mt-2 pt-2 border-t border-aura-outline-variant/10">
                                <div className="flex items-center border border-aura-outline-variant/50 rounded-md bg-aura-surface">
                                  <button 
                                    onClick={() => onUpdateQuantity(cartItem.id, -1)}
                                    className="px-1.5 py-0.5 text-xs text-aura-primary hover:bg-aura-outline-variant/20 rounded-l"
                                  >
                                    <Minus size={10} />
                                  </button>
                                  <span className="px-2 font-mono font-bold text-xs">{cartItem.quantity}</span>
                                  <button 
                                    onClick={() => onUpdateQuantity(cartItem.id, 1)}
                                    className="px-1.5 py-0.5 text-xs text-aura-primary hover:bg-aura-outline-variant/20 rounded-r"
                                  >
                                    <Plus size={10} />
                                  </button>
                                </div>
                                <span className="font-serif text-sm font-bold text-aura-primary">
                                  ${itemTotal.toFixed(2)}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}

              {currentStep === 'shipping' && (
                <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-6">
                  <div>
                    <h4 className="font-serif text-lg font-bold text-aura-primary mb-4">1. Delivery Destination</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-aura-outline mb-1.5">Recipient Full Name</label>
                        <input 
                          type="text" 
                          required
                          value={shippingName}
                          onChange={(e) => setShippingName(e.target.value)}
                          placeholder="Elizabeth Bennett"
                          className="w-full px-4 py-3 text-sm rounded-lg border border-aura-outline-variant focus:border-aura-primary focus:ring-0 outline-none bg-white text-aura-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-aura-outline mb-1.5">Email Address</label>
                        <input 
                          type="email" 
                          required
                          value={shippingEmail}
                          onChange={(e) => setShippingEmail(e.target.value)}
                          placeholder="elizabeth@coffee-lover.com"
                          className="w-full px-4 py-3 text-sm rounded-lg border border-aura-outline-variant focus:border-aura-primary focus:ring-0 outline-none bg-white text-aura-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-aura-outline mb-1.5">Shipping Address</label>
                        <textarea 
                          required
                          value={shippingAddress}
                          onChange={(e) => setShippingAddress(e.target.value)}
                          placeholder="123 Pemberley Estate, Derbyshire, NY 10012"
                          rows={2}
                          className="w-full px-4 py-3 text-sm rounded-lg border border-aura-outline-variant focus:border-aura-primary focus:ring-0 outline-none bg-white text-aura-primary resize-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-aura-outline-variant/30">
                    <h4 className="font-serif text-lg font-bold text-aura-primary mb-4">2. Payment Method</h4>
                    <div className="space-y-4 bg-white p-4 rounded-xl border border-aura-outline-variant/30">
                      <div className="flex items-center gap-2 mb-2 text-xs font-bold text-aura-secondary">
                        <CreditCard size={14} /> Secured Simulated Credit Card
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-wider text-aura-outline mb-1">Card Number</label>
                        <input 
                          type="text" 
                          required
                          maxLength={19}
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                          placeholder="4111 2222 3333 4444"
                          className="w-full px-3 py-2 text-sm rounded-lg border border-aura-outline-variant focus:border-aura-primary focus:ring-0 outline-none bg-aura-surface text-aura-primary font-mono"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[9px] font-bold uppercase tracking-wider text-aura-outline mb-1">Expiration</label>
                          <input 
                            type="text" 
                            required
                            maxLength={5}
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            placeholder="12/28"
                            className="w-full px-3 py-2 text-sm rounded-lg border border-aura-outline-variant focus:border-aura-primary focus:ring-0 outline-none bg-aura-surface text-aura-primary font-mono text-center"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold uppercase tracking-wider text-aura-outline mb-1">CVV</label>
                          <input 
                            type="password" 
                            required
                            maxLength={3}
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            placeholder="***"
                            className="w-full px-3 py-2 text-sm rounded-lg border border-aura-outline-variant focus:border-aura-primary focus:ring-0 outline-none bg-aura-surface text-aura-primary font-mono text-center"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </form>
              )}

              {currentStep === 'success' && (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6"
                  >
                    <CheckCircle2 size={36} />
                  </motion.div>
                  <h4 className="font-serif text-2xl font-bold text-aura-primary mb-2">Order Confirmed</h4>
                  <p className="text-sm text-aura-on-surface-variant max-w-sm mb-6 leading-relaxed">
                    Thank you for your order, <strong>{shippingName}</strong>. Your artisanal roast selection has been passed to our head master roaster in NY.
                  </p>

                  <div className="w-full bg-white rounded-xl border border-aura-outline-variant/30 p-5 text-left mb-8 space-y-3 shadow-sm text-xs">
                    <div className="flex justify-between border-b border-aura-outline-variant/10 pb-2 font-bold text-aura-outline uppercase tracking-wider">
                      <span>Receipt Details</span>
                      <span className="font-mono text-aura-primary">#AYSTACK-{Math.floor(Math.random() * 900000 + 100000)}</span>
                    </div>
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex justify-between text-aura-primary">
                        <span>{item.quantity}x {item.item.name} ({item.selectedSize})</span>
                        <span className="font-mono">${((item.item.price + (item.selectedSize === '500g' ? 12 : item.selectedSize === '1kg' ? 25.5 : 0)) * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                    <div className="border-t border-dashed border-aura-outline-variant/30 pt-3 space-y-1.5 font-sans">
                      <div className="flex justify-between text-aura-outline">
                        <span>Estimated Tax (8%):</span>
                        <span className="font-mono">${estimatedTax.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-aura-outline">
                        <span>Shipping:</span>
                        <span>{shippingFee === 0 ? 'FREE' : `$${shippingFee}`}</span>
                      </div>
                      <div className="flex justify-between font-bold text-sm text-aura-primary pt-1">
                        <span>Grand Total:</span>
                        <span className="font-mono text-base">${grandTotal.toFixed(2)}</span>
                      </div>
                    </div>
                    <div className="border-t border-aura-outline-variant/10 pt-3 text-[10px] text-aura-outline leading-normal flex gap-2 items-start">
                      <Package size={14} className="text-aura-secondary shrink-0 mt-0.5" />
                      <span>We will send tracking details to {shippingEmail} as soon as we slowly air-cool and hand-package your batches.</span>
                    </div>
                  </div>

                  <button 
                    onClick={handleResetAndClose}
                    className="w-full py-4 bg-aura-primary text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-aura-secondary transition-all"
                  >
                    Finish & Back to Shop
                  </button>
                </div>
              )}
            </div>

            {/* Footer Summary & Triggers (only if not success and items exist) */}
            {currentStep !== 'success' && cartItems.length > 0 && (
              <div className="p-6 border-t border-aura-outline-variant/30 bg-white space-y-4">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-aura-outline">
                    <span>Subtotal:</span>
                    <span className="font-mono text-aura-primary font-bold">${subtotal.toFixed(2)}</span>
                  </div>
                  {currentStep === 'shipping' && (
                    <>
                      <div className="flex justify-between text-aura-outline">
                        <span>Estimated Sales Tax (8%):</span>
                        <span className="font-mono text-aura-primary font-bold">${estimatedTax.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-aura-outline">
                        <span>Shipping Courier:</span>
                        <span className="font-sans text-aura-primary font-bold">
                          {shippingFee === 0 ? 'Complementary (Free)' : `$${shippingFee}`}
                        </span>
                      </div>
                    </>
                  )}
                  <div className="flex justify-between text-sm font-bold text-aura-primary pt-2 border-t border-aura-outline-variant/15">
                    <span>{currentStep === 'shipping' ? 'Grand Total:' : 'Estimated Total:'}</span>
                    <span className="font-serif text-lg">${currentStep === 'shipping' ? grandTotal.toFixed(2) : subtotal.toFixed(2)}</span>
                  </div>
                </div>

                {currentStep === 'cart' ? (
                  <button 
                    onClick={() => setCurrentStep('shipping')}
                    className="w-full py-4 bg-aura-primary hover:bg-aura-primary-container text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    Proceed to Checkout <ChevronRight size={14} />
                  </button>
                ) : (
                  <div className="flex gap-3">
                    <button 
                      type="button"
                      onClick={() => setCurrentStep('cart')}
                      className="w-1/3 py-4 border border-aura-outline-variant hover:border-aura-primary text-aura-primary rounded-xl text-xs font-bold uppercase tracking-widest transition-all"
                    >
                      Back
                    </button>
                    <button 
                      form="checkout-form"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-2/3 py-4 bg-aura-primary hover:bg-aura-primary-container disabled:bg-aura-primary/50 text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? 'Verifying payment...' : `Authorise & Pay`}
                    </button>
                  </div>
                )}
                
                <div className="text-center">
                  <span className="text-[10px] text-aura-outline font-sans">
                    {subtotal > 50 
                      ? '🎉 Complementary carbon-neutral shipping applied!' 
                      : `Free carbon-neutral shipping on orders above $50. Add $${(50 - subtotal).toFixed(2)} more.`}
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
