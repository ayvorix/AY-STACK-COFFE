import React, { useState } from 'react';
import { 
  ShoppingBag, Search, Menu, X, Calendar, MapPin, 
  Sparkles, Coffee, ArrowRight, Heart, HeartOff, Star, ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { COFFEE_ITEMS, SUBSCRIPTION_TIERS, BREW_STEPS, FARM_LOCATIONS, GALLERY_IMAGES } from './data';
import { CoffeeItem, CartItem, SubscriptionTier } from './types';

import CoffeeCard from './components/CoffeeCard';
import CoffeeDetailModal from './components/CoffeeDetailModal';
import CartDrawer from './components/CartDrawer';
import ReservationModal from './components/ReservationModal';
import SubscriptionModal from './components/SubscriptionModal';

// Local image imports
import heroBg from '../assets/images/hero/hero-bg.webp';
import storySide from '../assets/images/backgrounds/story-side.webp';
import yirgacheffeImg from '../assets/images/coffee/yirgacheffe.webp';
import velvetMidnightImg from '../assets/images/coffee/velvet-midnight.webp';
import worldMap from '../assets/images/backgrounds/world-map.webp';
import pinstripe from '../assets/images/backgrounds/pinstripe.png';
import nycMap from '../assets/images/backgrounds/nyc-map.webp';


export default function App() {
  // Navigation & UI States
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  
  // Customization selection triggers
  const [selectedCoffee, setSelectedCoffee] = useState<CoffeeItem | null>(null);
  const [selectedSubscription, setSelectedSubscription] = useState<SubscriptionTier | null>(null);

  // Cart Management
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoast, setSelectedRoast] = useState<string>('All');

  // Favorites (Client-only state)
  const [favorites, setFavorites] = useState<string[]>([]);

  // Toast / Newsletter
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isNewsletterSubscribed, setIsNewsletterSubscribed] = useState(false);

  // Quick Action notification banner
  const [bannerNotice, setBannerNotice] = useState<string | null>(null);

  // Map origin interaction
  const [hoveredOrigin, setHoveredOrigin] = useState<string | null>(null);

  const showBannerMessage = (message: string) => {
    setBannerNotice(message);
    setTimeout(() => {
      setBannerNotice(null);
    }, 3000);
  };

  const handleAddToCart = (newCartItem: CartItem) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.id === newCartItem.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += newCartItem.quantity;
        return updated;
      }
      return [...prev, newCartItem];
    });
    showBannerMessage(`🛒 Added ${newCartItem.quantity}x ${newCartItem.item.name} (${newCartItem.selectedSize}) to bag!`);
  };

  const handleQuickAdd = (item: CoffeeItem) => {
    // Quick Add defaults to Whole Bean, 250g
    const cartId = `${item.id}-whole-bean-250g`;
    const quickItem: CartItem = {
      id: cartId,
      item,
      quantity: 1,
      selectedGrind: 'Whole Bean',
      selectedSize: '250g'
    };
    handleAddToCart(quickItem);
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCartItems((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          const nextQty = item.quantity + delta;
          return nextQty > 0 ? { ...item, quantity: nextQty } : null;
        }
        return item;
      }).filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveFromCart = (id: string) => {
    const itemToRemove = cartItems.find(i => i.id === id);
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    if (itemToRemove) {
      showBannerMessage(`🗑️ Removed ${itemToRemove.item.name} from your bag.`);
    }
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites(prev => {
      if (prev.includes(id)) {
        showBannerMessage("Removed coffee from your favorites list.");
        return prev.filter(fId => fId !== id);
      } else {
        showBannerMessage("❤️ Added coffee to your favorites list!");
        return [...prev, id];
      }
    });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsNewsletterSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
    }, 4000);
  };

  // Filter coffees
  const filteredCoffees = COFFEE_ITEMS.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.notes.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRoast = selectedRoast === 'All' || item.roast === selectedRoast;
    return matchesSearch && matchesRoast;
  });

  const cartTotalQty = cartItems.reduce((acc, c) => acc + c.quantity, 0);

  const roastTypes = ['All', 'Light', 'Medium', 'Medium-Dark', 'Dark', 'Extra Dark'];

  return (
    <div className="bg-aura-surface text-aura-primary font-sans antialiased overflow-x-hidden min-h-screen">
      
      {/* Dynamic Toast Notice Banner */}
      <AnimatePresence>
        {bannerNotice && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-aura-primary-container text-white px-6 py-3.5 rounded-xl shadow-2xl flex items-center gap-3 text-xs font-bold tracking-wider uppercase border border-aura-on-primary-container"
          >
            <Sparkles size={16} className="text-aura-primary-fixed animate-spin" />
            <span>{bannerNotice}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Navbar */}
      <nav className="fixed top-0 w-full z-40 bg-aura-surface/90 backdrop-blur-md border-b border-aura-outline-variant/10 shadow-sm transition-all duration-300">
        <div className="flex justify-between items-center h-20 px-4 md:px-12 max-w-7xl mx-auto">
          
          {/* Logo */}
          <a href="#" className="font-serif text-3xl font-extrabold tracking-tight text-aura-primary hover:opacity-80 transition-opacity">
            AY Stack
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8 font-sans text-xs uppercase tracking-widest font-bold">
            <a href="#story" className="text-aura-on-surface-variant hover:text-aura-primary transition-colors pb-1 border-b-2 border-transparent hover:border-aura-secondary">Our Story</a>
            <a href="#featured" className="text-aura-on-surface-variant hover:text-aura-primary transition-colors pb-1 border-b-2 border-transparent hover:border-aura-secondary">Featured</a>
            <a href="#collection" className="text-aura-on-surface-variant hover:text-aura-primary transition-colors pb-1 border-b-2 border-transparent hover:border-aura-secondary">Boutique Menu</a>
            <a href="#farms" className="text-aura-on-surface-variant hover:text-aura-primary transition-colors pb-1 border-b-2 border-transparent hover:border-aura-secondary">Origins</a>
            <a href="#subscriptions" className="text-aura-on-surface-variant hover:text-aura-primary transition-colors pb-1 border-b-2 border-transparent hover:border-aura-secondary">Subscriptions</a>
            <a href="#contact" className="text-aura-on-surface-variant hover:text-aura-primary transition-colors pb-1 border-b-2 border-transparent hover:border-aura-secondary">Flagship</a>
          </div>

          {/* Quick Shopping Cart and Booking Controls */}
          <div className="flex items-center space-x-3 md:space-x-5">
            <button 
              onClick={() => setIsReservationOpen(true)}
              className="hidden sm:flex items-center gap-2 px-4 py-2 text-[10px] tracking-widest uppercase font-extrabold bg-aura-primary-container hover:bg-aura-primary text-white rounded-lg shadow-sm transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <Calendar size={12} /> Book Table
            </button>

            {/* Shopping cart button */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-3 rounded-full hover:bg-aura-surface-container text-aura-primary transition-all active:scale-95 flex items-center justify-center border border-aura-outline-variant/20 bg-white shadow-sm"
              aria-label="Shopping Bag"
            >
              <ShoppingBag size={18} />
              {cartTotalQty > 0 && (
                <span className="absolute -top-1 -right-1 bg-aura-secondary text-white text-[9px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-aura-surface shadow-md">
                  {cartTotalQty}
                </span>
              )}
            </button>

            {/* Hamburger Mobile Menu toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-3 rounded-full hover:bg-aura-surface-container text-aura-primary transition-all active:scale-95 border border-aura-outline-variant/20 bg-white"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-white border-t border-aura-outline-variant/20 overflow-hidden text-xs uppercase tracking-widest font-bold text-center"
            >
              <div className="px-6 py-6 space-y-4">
                <a 
                  href="#story" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2 text-aura-on-surface-variant hover:text-aura-primary border-b border-aura-outline-variant/10"
                >
                  Our Story
                </a>
                <a 
                  href="#featured" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2 text-aura-on-surface-variant hover:text-aura-primary border-b border-aura-outline-variant/10"
                >
                  Featured
                </a>
                <a 
                  href="#collection" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2 text-aura-on-surface-variant hover:text-aura-primary border-b border-aura-outline-variant/10"
                >
                  Boutique Menu
                </a>
                <a 
                  href="#farms" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2 text-aura-on-surface-variant hover:text-aura-primary border-b border-aura-outline-variant/10"
                >
                  Origins Map
                </a>
                <a 
                  href="#subscriptions" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2 text-aura-on-surface-variant hover:text-aura-primary border-b border-aura-outline-variant/10"
                >
                  Subscriptions
                </a>
                <a 
                  href="#contact" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2 text-aura-on-surface-variant hover:text-aura-primary"
                >
                  Flagship
                </a>
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsReservationOpen(true);
                  }}
                  className="w-full py-3 bg-aura-primary text-white rounded-xl shadow-md mt-4"
                >
                  Book Flagship Table
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Cinema Hero Spotlight */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Cinematic Backdrop Image */}
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center transition-transform duration-[10s] scale-105 hover:scale-110" 
            style={{ 
              backgroundImage: `url('${heroBg}')` 
            }}
          />

          {/* Backdrop screen darkening overlay */}
          <div className="absolute inset-0 bg-black/55 backdrop-brightness-75" />
        </div>

        {/* Hero content container */}
        <div className="relative z-10 text-center text-white px-6 md:px-12 max-w-4xl">
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-sans text-[11px] font-bold uppercase tracking-[0.3em] text-aura-primary-fixed mb-5"
          >
            ESTABLISHED 1984 • ARTISANAL ROASTERS
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-5xl md:text-7xl lg:text-[100px] leading-tight mb-8 font-semibold tracking-tight"
          >
            Crafted Slowly.<br/>Served Perfectly.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-sans text-sm md:text-lg max-w-2xl mx-auto mb-10 text-white/80 leading-relaxed font-light"
          >
            An uncompromising pursuit of the perfect slow-batch roast. From legendary high-altitude volcanic estates straight to your morning pouring ritual, experience the sensory excellence of AY STACK.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a 
              href="#collection" 
              className="w-full sm:w-auto font-sans text-xs font-bold uppercase tracking-wider bg-white text-aura-primary px-10 py-5 rounded-xl hover:bg-aura-primary hover:text-white transition-all shadow-lg hover:-translate-y-1"
            >
              Explore Collection
            </a>
            <a 
              href="#story" 
              className="w-full sm:w-auto font-sans text-xs font-bold uppercase tracking-wider border border-white/60 text-white px-10 py-5 rounded-xl hover:bg-white/15 transition-all hover:-translate-y-1"
            >
              The AY Stack Story
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator icon */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-60 flex flex-col items-center">
          <span className="text-[10px] font-bold tracking-widest uppercase text-white/60 mb-2">Scroll Down</span>
          <ArrowRight className="text-white transform rotate-90" size={16} />
        </div>
      </section>

      {/* The Story Section */}
      <section className="py-24 md:py-32 px-4 md:px-12 max-w-7xl mx-auto overflow-hidden" id="story">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="font-sans text-xs font-bold uppercase tracking-widest text-aura-secondary">
              OUR PRECIOUS HERITAGE
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-[54px] leading-tight text-aura-primary font-medium">
              The Art of the<br/>Slow-Batch Roast
            </h2>
            
            <div className="space-y-5 text-sm md:text-base text-aura-on-surface-variant leading-relaxed font-light">
              <p>
                At AY STACK, we believe time is our most essential component. Our roasters observe every unique crop with highly sensitive, rhythmic precision—waiting for the precise second when the beans achieve their harmonic flavor peak.
              </p>
              <p>
                Small-batch roasting isn't merely an manufacturing method; it is our promise of absolute sensory excellence. We bridge the gap between ancient high-altitude soils and your modern porcelain cup, ensuring every note of chocolate, rich honey, and volcanic earth is fully preserved.
              </p>
            </div>

            <div className="mt-8 flex items-center space-x-4 border-l-4 border-aura-primary pl-6 py-1">
              <p className="font-serif text-lg md:text-xl italic text-aura-primary leading-snug">
                "Coffee is the sweet, silent space between the frantic beats of the day."
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Elegant Side Image */}
            <div 
              className="w-full aspect-[4/5] bg-cover bg-center rounded-2xl shadow-2xl overflow-hidden"
              style={{ 
                backgroundImage: `url('${storySide}')` 
              }}
            />

            
            {/* Badge Overlay */}
            <div className="absolute -bottom-6 -left-6 bg-aura-primary text-white p-6 shadow-xl rounded-xl hidden sm:flex flex-col items-center justify-center text-center w-40 h-40 border border-white/10">
              <ShieldCheck size={28} className="text-aura-primary-fixed mb-2" />
              <span className="font-sans text-[10px] font-bold tracking-wider leading-snug uppercase">
                100% ORGANIC CERTIFIED
              </span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Featured Selection (Masterwork Series) */}
      <section className="bg-aura-surface-container py-24 md:py-32" id="featured">
        <div className="px-4 md:px-12 max-w-7xl mx-auto">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-16 gap-4">
            <div>
              <p className="font-sans text-xs font-bold uppercase tracking-widest text-aura-secondary mb-2">
                SEASONAL PICKS
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-aura-primary font-medium">
                Masterwork Series
              </h2>
            </div>
            <a 
              href="#collection" 
              className="font-sans text-xs font-bold uppercase tracking-widest text-aura-primary border-b border-aura-primary pb-1 hover:opacity-60 transition-opacity"
            >
              View Full Menu →
            </a>
          </div>

          <div className="space-y-8 lg:space-y-12">
            
            {/* Featured Item 1: Ethiopian Yirgacheffe */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group relative flex flex-col md:flex-row bg-white rounded-2xl overflow-hidden shadow-lg border border-aura-outline-variant/20 hover:shadow-xl transition-all duration-500"
            >
              <div className="md:w-1/2 overflow-hidden relative h-[300px] md:h-[450px]">
                <img 
                  src={yirgacheffeImg} 
                  alt="Ethiopian Yirgacheffe"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                <div className="absolute top-4 left-4 bg-aura-primary/90 text-white text-[10px] tracking-wider uppercase font-extrabold px-3.5 py-1.5 rounded-full backdrop-blur-sm shadow-md">
                  LIMITED RESERVE
                </div>
              </div>

              <div className="md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <span className="font-sans text-[10px] font-bold text-aura-secondary uppercase tracking-widest mb-3">
                  ORIGIN: ETHIOPIA G1
                </span>
                <h3 className="font-serif text-3xl md:text-4xl font-semibold mb-4 text-aura-primary">
                  Ethiopian Yirgacheffe G1
                </h3>
                <p className="font-sans text-sm md:text-base text-aura-on-surface-variant leading-relaxed mb-8 font-light">
                  A floral symphony with notes of pristine jasmine and wild forest honey. Harvested at an extreme 2200m altitude, this bean undergoes a delicate, temperature-controlled 48-hour fermentation process to unlock its legendary bright citric acidity.
                </p>

                <div className="grid grid-cols-2 gap-4 border-y border-aura-outline-variant/20 py-5 mb-8 text-xs font-sans">
                  <div>
                    <span className="text-aura-outline uppercase font-bold text-[9px] tracking-wider block mb-1">Processing Method</span>
                    <span className="text-aura-primary font-bold">Washed Arabica Heirloom</span>
                  </div>
                  <div>
                    <span className="text-aura-outline uppercase font-bold text-[9px] tracking-wider block mb-1">Body Profile</span>
                    <span className="text-aura-primary font-bold">Light, Tea-like & Clean</span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => {
                      const item = COFFEE_ITEMS.find(i => i.id === 'pour-over');
                      if (item) setSelectedCoffee(item);
                    }}
                    className="flex-1 py-4 bg-aura-primary hover:bg-aura-secondary text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-md text-center"
                  >
                    Configure Custom Order
                  </button>
                  <button 
                    onClick={() => {
                      const item = COFFEE_ITEMS.find(i => i.id === 'pour-over');
                      if (item) handleQuickAdd(item);
                    }}
                    className="p-4 border border-aura-outline-variant hover:border-aura-primary hover:bg-aura-surface rounded-xl text-aura-primary transition-all"
                    title="Quick Add"
                  >
                    <ShoppingBag size={16} />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Featured Item 2: Velvet Midnight */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group relative flex flex-col md:flex-row-reverse bg-white rounded-2xl overflow-hidden shadow-lg border border-aura-outline-variant/20 hover:shadow-xl transition-all duration-500"
            >
              <div className="md:w-1/2 overflow-hidden relative h-[300px] md:h-[450px]">
                <img 
                  src={velvetMidnightImg} 
                  alt="Velvet Midnight Espresso"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                <div className="absolute top-4 right-4 bg-aura-secondary text-white text-[10px] tracking-wider uppercase font-extrabold px-3.5 py-1.5 rounded-full backdrop-blur-sm shadow-md">
                  SIGNATURE BLEND
                </div>
              </div>

              <div className="md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <span className="font-sans text-[10px] font-bold text-aura-secondary uppercase tracking-widest mb-3">
                  ORIGIN: LATIN AMERICA & SUMATRA
                </span>
                <h3 className="font-serif text-3xl md:text-4xl font-semibold mb-4 text-aura-primary">
                  Velvet Midnight Roast
                </h3>
                <p className="font-sans text-sm md:text-base text-aura-on-surface-variant leading-relaxed mb-8 font-light">
                  Meticulously calibrated for the bold espresso explorer, our signature Velvet Midnight blend offers a syrupy, heavy mouthfeel with deep organic undertones of dark melted cocoa and sweet toasted hazelnuts.
                </p>

                <div className="grid grid-cols-2 gap-4 border-y border-aura-outline-variant/20 py-5 mb-8 text-xs font-sans">
                  <div>
                    <span className="text-aura-outline uppercase font-bold text-[9px] tracking-wider block mb-1">Processing Method</span>
                    <span className="text-aura-primary font-bold">Pulped Natural Honey</span>
                  </div>
                  <div>
                    <span className="text-aura-outline uppercase font-bold text-[9px] tracking-wider block mb-1">Body Profile</span>
                    <span className="text-aura-primary font-bold">Thick, Syrupy & Velvet Cream</span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => {
                      const item = COFFEE_ITEMS.find(i => i.id === 'espresso');
                      if (item) setSelectedCoffee(item);
                    }}
                    className="flex-1 py-4 bg-aura-primary hover:bg-aura-secondary text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-md text-center"
                  >
                    Configure Custom Order
                  </button>
                  <button 
                    onClick={() => {
                      const item = COFFEE_ITEMS.find(i => i.id === 'espresso');
                      if (item) handleQuickAdd(item);
                    }}
                    className="p-4 border border-aura-outline-variant hover:border-aura-primary hover:bg-aura-surface rounded-xl text-aura-primary transition-all"
                    title="Quick Add"
                  >
                    <ShoppingBag size={16} />
                  </button>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Full Coffee Collection / Boutique Menu Grid */}
      <section className="py-24 md:py-32 px-4 md:px-12 max-w-7xl mx-auto" id="collection">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-aura-secondary">
            OUR COMPREHENSIVE MENU
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-aura-primary font-medium">
            The AY Stack Collection
          </h2>
          <p className="font-sans text-sm md:text-base text-aura-on-surface-variant max-w-xl mx-auto font-light">
            From heritage high-body dark espressos to microfoam lattes and hand-pour specialty drip items, explore our interactive menu.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white rounded-2xl border border-aura-outline-variant/30 p-5 mb-16 flex flex-col md:flex-row gap-5 items-center justify-between shadow-sm">
          
          {/* Search Input */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-aura-outline" size={16} />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, origin or flavor profiles (e.g. Cocoa, Jasmine)..."
              className="w-full pl-11 pr-4 py-3 text-xs font-sans rounded-xl border border-aura-outline-variant/60 focus:border-aura-primary focus:ring-0 outline-none bg-aura-surface/50 text-aura-primary font-medium"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-aura-outline hover:text-aura-primary text-[10px] font-bold"
              >
                Clear
              </button>
            )}
          </div>

          {/* Segmented Filter Pills */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto items-center justify-center">
            <span className="text-[10px] uppercase font-bold tracking-wider text-aura-outline mr-2 hidden lg:inline">Roast:</span>
            {roastTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedRoast(type)}
                className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-all ${
                  selectedRoast === type
                    ? 'bg-aura-primary text-white shadow-sm scale-105'
                    : 'bg-aura-surface-container hover:bg-aura-outline-variant/30 text-aura-primary'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Active Filters Summary */}
        {(searchQuery || selectedRoast !== 'All') && (
          <div className="mb-8 flex items-center justify-between bg-aura-secondary-container/20 p-4 rounded-xl border border-aura-secondary-container/40 text-xs">
            <div className="flex items-center gap-2 text-aura-on-secondary-container font-medium">
              <span>Displaying <strong>{filteredCoffees.length}</strong> matched coffees for</span>
              {searchQuery && <span className="bg-white px-2 py-0.5 rounded border border-aura-outline-variant/30 font-bold">"{searchQuery}"</span>}
              {selectedRoast !== 'All' && <span className="bg-white px-2 py-0.5 rounded border border-aura-outline-variant/30 font-bold">Roast: {selectedRoast}</span>}
            </div>
            <button 
              onClick={() => {
                setSearchQuery('');
                setSelectedRoast('All');
              }}
              className="text-aura-secondary hover:underline font-bold text-[10px] uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Dynamic Grid */}
        {filteredCoffees.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-aura-outline-variant/20 shadow-sm max-w-xl mx-auto px-6">
            <Coffee className="mx-auto text-aura-outline opacity-40 mb-4 animate-bounce" size={48} />
            <h3 className="font-serif text-xl font-bold text-aura-primary mb-2">No Coffees Found</h3>
            <p className="text-sm text-aura-on-surface-variant font-light mb-6">
              We couldn't find any roast that matches your exact criteria. Try resetting the filters or typing a different search phrase.
            </p>
            <button 
              onClick={() => {
                setSearchQuery('');
                setSelectedRoast('All');
              }}
              className="px-6 py-3 bg-aura-primary text-white text-xs font-bold uppercase tracking-widest rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8">
            {filteredCoffees.map((coffee) => (
              <div key={coffee.id} className="relative">
                {/* Custom Card wrapper to include Favorite heart button inside our card logic */}
                <CoffeeCard 
                  item={coffee} 
                  onSelect={setSelectedCoffee} 
                  onQuickAdd={handleQuickAdd} 
                />

                {/* Heart favorite action positioned directly on card boundary */}
                <button
                  onClick={() => handleToggleFavorite(coffee.id)}
                  className="absolute top-4 left-4 z-10 p-2 rounded-full transition-all bg-white/80 backdrop-blur-sm shadow-md hover:bg-white text-aura-primary active:scale-90"
                  title={favorites.includes(coffee.id) ? "Remove from Favorites" : "Add to Favorites"}
                >
                  {favorites.includes(coffee.id) ? (
                    <Heart size={15} className="text-rose-600 fill-rose-600" />
                  ) : (
                    <Heart size={15} className="text-aura-outline hover:text-rose-600" />
                  )}
                </button>
              </div>
            ))}
          </div>
        )}

      </section>

      {/* Global Origins Interactive Map Section */}
      <section className="py-24 md:py-32 bg-aura-primary-container text-white relative overflow-hidden" id="farms">
        <div className="px-4 md:px-12 max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            
            {/* Map Descriptions */}
            <div className="lg:col-span-5 space-y-6">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-aura-primary-fixed">
                GLOBAL HERITAGE
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-aura-primary-fixed-dim font-medium leading-tight">
                From Pristine High-Altitude Peaks
              </h2>
              <p className="text-sm md:text-base text-white/70 leading-relaxed font-light mb-8">
                We travel meticulously to locate volcanic estates that provide micro-climates ideal for slow sugar production. Tap on any coffee origin below to discover coordinates and profiles:
              </p>

              <div className="space-y-4">
                {FARM_LOCATIONS.map((farm) => (
                  <div 
                    key={farm.name}
                    onMouseEnter={() => setHoveredOrigin(farm.name)}
                    onMouseLeave={() => setHoveredOrigin(null)}
                    className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                      hoveredOrigin === farm.name 
                        ? 'bg-white text-aura-primary border-white scale-[1.02] shadow-lg' 
                        : 'bg-white/5 border-white/10 text-white hover:border-white/30'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-serif text-lg font-bold">{farm.name}</h4>
                      <MapPin size={16} className={hoveredOrigin === farm.name ? 'text-aura-secondary' : 'text-white/40'} />
                    </div>
                    <p className={`text-xs font-medium ${hoveredOrigin === farm.name ? 'text-aura-outline' : 'text-white/60'}`}>
                      {farm.altitude} • {farm.process} • {farm.variety}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulated Interactive World Map */}
            <div className="lg:col-span-7 flex justify-center items-center">
              <div className="w-full max-w-lg aspect-square relative rounded-full border border-white/10 flex items-center justify-center p-8 bg-black/10">
                
                {/* World Map Background (Rotates Slowly) */}
                <div 
                  className="absolute inset-4 rounded-full bg-cover opacity-15 animate-[spin_100s_linear_infinite]"
                  style={{ 
                    backgroundImage: `url('${worldMap}')` 
                  }}
                />


                {/* Spot Pins layered on top */}
                {FARM_LOCATIONS.map((farm) => {
                  const isActive = hoveredOrigin === farm.name;
                  return (
                    <div 
                      key={farm.name}
                      onMouseEnter={() => setHoveredOrigin(farm.name)}
                      onMouseLeave={() => setHoveredOrigin(null)}
                      className="absolute cursor-pointer transition-all duration-300"
                      style={{ 
                        left: `${farm.coordinates.x}%`, 
                        top: `${farm.coordinates.y}%` 
                      }}
                    >
                      {/* Ring ripple */}
                      <div className={`absolute -inset-2.5 rounded-full bg-aura-primary-fixed animate-ping opacity-75 ${isActive ? 'block' : 'hidden'}`} />
                      
                      <div className={`w-4 h-4 rounded-full border-2 border-white shadow-lg flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-aura-secondary scale-125' : 'bg-aura-primary-fixed-dim'}`} />
                      
                      {/* Name tag overlay on pin hover */}
                      <div className={`absolute left-1/2 -translate-x-1/2 -translate-y-8 bg-white text-aura-primary text-[10px] font-bold uppercase tracking-wider py-1 px-2.5 rounded-md shadow-md whitespace-nowrap transition-all ${isActive ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 pointer-events-none'}`}>
                        {farm.name}
                      </div>
                    </div>
                  );
                })}

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                  <span className="font-serif text-3xl md:text-4xl text-aura-primary-fixed-dim font-bold tracking-tight">AY STACK</span>
                  <span className="text-[10px] tracking-widest text-white/50 uppercase font-bold mt-1">ESTATE ORIGINS</span>
                </div>

              </div>
            </div>

          </div>
        </div>
        
        {/* Pinstripe overlay texture */}
        <div className="absolute inset-0 opacity-5 pointer-events-none mix-blend-overlay" style={{ backgroundImage: `url('${pinstripe}')` }} />

      </section>

      {/* Brewing Process (Sacred Journey) */}
      <section className="py-24 md:py-32 px-4 md:px-12 max-w-7xl mx-auto" id="brewing">
        <div className="text-center mb-20 space-y-4">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-aura-secondary">
            OUR SACRED PROCESS
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-aura-primary font-medium">
            The Sacred Journey
          </h2>
          <p className="font-sans text-sm md:text-base text-aura-on-surface-variant font-light max-w-md mx-auto">
            The five essential, uncompromised stages of the AY Stack coffee experience.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-[1.5px] bg-aura-outline-variant/30 z-0" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {BREW_STEPS.map((step) => (
              <motion.div 
                key={step.step}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: step.step * 0.1 }}
                className="text-center group bg-white lg:bg-transparent p-6 lg:p-0 rounded-2xl border border-aura-outline-variant/10 lg:border-transparent shadow-sm lg:shadow-none"
              >
                {/* Step Circle */}
                <div className="w-16 h-16 lg:w-20 lg:h-20 bg-white border border-aura-outline-variant/40 rounded-full flex items-center justify-center mx-auto mb-6 text-xl lg:text-2xl font-serif font-bold text-aura-primary group-hover:bg-aura-primary group-hover:text-white group-hover:border-transparent group-hover:scale-105 shadow-md transition-all duration-300">
                  {step.step}
                </div>
                
                <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-aura-primary mb-3">
                  {step.title}
                </h4>
                
                <p className="font-sans text-xs text-aura-on-surface-variant leading-relaxed font-light">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coffee Subscription Section */}
      <section className="py-24 md:py-32 bg-aura-surface-container-low" id="subscriptions">
        <div className="px-4 md:px-12 max-w-7xl mx-auto">
          
          <div className="text-center mb-16 space-y-4">
            <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-aura-secondary">
              NEVER RUN OUT OF COFFEE
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-aura-primary font-medium">
              AY Stack Coffee Subscriptions
            </h2>
            <p className="font-sans text-sm md:text-base text-aura-on-surface-variant max-w-md mx-auto font-light">
              Calibrate recurring deliveries of seasonal crops tailored precisely to your schedule.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-6">
            {SUBSCRIPTION_TIERS.map((tier) => (
              <motion.div 
                key={tier.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col justify-between p-8 md:p-10 rounded-2xl shadow-md border transition-all duration-300 relative ${
                  tier.isPopular 
                    ? 'bg-aura-primary-container text-white scale-105 border-transparent shadow-xl z-10 md:-translate-y-2' 
                    : 'bg-white border-aura-outline-variant/30 text-aura-primary hover:border-aura-primary'
                }`}
              >
                {tier.isPopular && (
                  <div className="absolute top-0 right-10 -translate-y-1/2 bg-aura-secondary text-white px-4 py-1.5 font-sans text-[9px] font-extrabold rounded-full tracking-widest uppercase">
                    MOST POPULAR CHOICE
                  </div>
                )}

                <div>
                  <h3 className="font-serif text-2xl font-bold mb-2">{tier.name}</h3>
                  <p className={`text-xs mb-8 ${tier.isPopular ? 'text-white/70' : 'text-aura-on-surface-variant'}`}>
                    {tier.subtitle}
                  </p>

                  <p className="font-serif text-4xl font-extrabold mb-8 flex items-baseline gap-1">
                    ${tier.price}
                    <span className={`text-xs font-sans font-bold uppercase tracking-wider ${tier.isPopular ? 'text-white/50' : 'text-aura-outline'}`}>
                      /{tier.frequency}
                    </span>
                  </p>

                  <ul className="space-y-4 mb-10 text-xs">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className={`p-0.5 rounded-full shrink-0 ${tier.isPopular ? 'bg-white/10 text-aura-primary-fixed-dim' : 'bg-aura-secondary/10 text-aura-secondary'}`}>
                          ✓
                        </span>
                        <span className={tier.isPopular ? 'text-white/90' : 'text-aura-on-surface-variant'}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  onClick={() => setSelectedSubscription(tier)}
                  className={`w-full py-4 text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-sm ${
                    tier.isPopular 
                      ? 'bg-white text-aura-primary hover:bg-aura-primary-fixed' 
                      : 'border border-aura-primary bg-transparent text-aura-primary hover:bg-aura-primary hover:text-white'
                  }`}
                >
                  Configure Plan
                </button>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Gallery (Visual Masonry grid) */}
      <section className="py-24 md:py-32 px-4 md:px-12 max-w-7xl mx-auto overflow-hidden">
        
        <div className="text-center mb-16 space-y-3">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-aura-secondary">
            VISUAL STORYTELLING
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-aura-primary font-medium">
            Sensory Encounters
          </h2>
        </div>

        <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="relative overflow-hidden rounded-2xl group shadow-md cursor-pointer border border-aura-outline-variant/10 bg-aura-surface-container"
            >
              <img 
                src={img.url} 
                alt={img.desc}
                className="w-full h-auto object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5 rounded-2xl">
                <p className="text-xs text-white leading-normal font-sans tracking-wide">
                  {img.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Flagship NYC Visit Boutique Section */}
      <section className="py-24 md:py-32 bg-aura-surface-container-highest" id="contact">
        <div className="px-4 md:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <p className="font-sans text-xs font-bold uppercase tracking-widest text-aura-secondary">
                VISIT OUR LUXURY FLAGSHIP
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-aura-primary font-medium leading-tight">
                Experience AY Stack in Person
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-4 border-y border-aura-outline-variant/30">
                <div>
                  <h5 className="font-sans text-xs font-bold uppercase tracking-widest text-aura-outline mb-3">
                    Heritage Location
                  </h5>
                  <p className="text-sm text-aura-on-surface-variant leading-relaxed">
                    42nd Artisanal Way<br/>
                    Heritage District, New York, NY 10012
                  </p>
                </div>
                <div>
                  <h5 className="font-sans text-xs font-bold uppercase tracking-widest text-aura-outline mb-3">
                    Boutique Hours
                  </h5>
                  <p className="text-sm text-aura-on-surface-variant leading-relaxed font-mono">
                    Mon — Fri: 07:00 AM - 08:00 PM<br/>
                    Sat — Sun: 08:00 AM - 09:00 PM
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                <button 
                  onClick={() => setIsReservationOpen(true)}
                  className="bg-aura-primary hover:bg-aura-primary-container text-white px-8 py-4 font-sans text-xs font-bold uppercase tracking-widest rounded-xl hover:-translate-y-0.5 active:translate-y-0 shadow-md transition-all"
                >
                  Book Tasting Reservation
                </button>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="border border-aura-primary text-center hover:bg-aura-surface bg-transparent text-aura-primary px-8 py-4 font-sans text-xs font-bold uppercase tracking-widest rounded-xl hover:-translate-y-0.5 active:translate-y-0 shadow-sm transition-all"
                >
                  Get Directions Map
                </a>
              </div>
            </motion.div>

            {/* Simulated interactive Location Map */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="h-[350px] md:h-[500px] bg-white rounded-2xl overflow-hidden shadow-2xl relative border border-aura-outline-variant/30"
            >
              <div 
                className="w-full h-full grayscale opacity-85 hover:grayscale-0 transition-all duration-1000 bg-cover bg-center"
                style={{ 
                  backgroundImage: `url('${nycMap}')` 
                }}
              />

              
              {/* Frame border highlight */}
              <div className="absolute inset-0 pointer-events-none border-[12px] border-aura-surface-container-highest" />

              {/* Pin Accent Indicator */}
              <div className="absolute top-[48%] left-[50%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                <div className="absolute -inset-4 bg-aura-secondary animate-ping opacity-60 rounded-full" />
                <MapPin size={32} className="text-aura-secondary relative drop-shadow-md filter animate-bounce" />
                <div className="bg-white/95 text-aura-primary font-bold text-[9px] uppercase tracking-wider py-1 px-2.5 rounded-md shadow-lg border border-aura-outline-variant/40 mt-1">
                  AY STACK NYC FLAGSHIP
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Premium Footer */}
      <footer className="bg-aura-primary-container text-white py-20 overflow-hidden border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 px-4 md:px-12 max-w-7xl mx-auto">
          
          <div className="md:col-span-4 space-y-6">
            <a href="#" className="font-serif text-3xl font-extrabold tracking-tight text-white block">
              AY STACK
            </a>
            <p className="text-xs text-white/60 leading-relaxed max-w-sm font-light">
              Curating the world's most exceptional volcanic coffee experiences through uncompromised craft, sensory-driven batch roasting, and micro-lot storytelling.
            </p>
            <div className="flex space-x-6 text-[10px] font-bold tracking-widest uppercase text-white/50">
              <a href="#" className="hover:text-aura-primary-fixed-dim transition-colors">Instagram</a>
              <a href="#" className="hover:text-aura-primary-fixed-dim transition-colors">Twitter</a>
              <a href="#" className="hover:text-aura-primary-fixed-dim transition-colors">Vimeo</a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h6 className="font-sans text-[10px] font-bold uppercase tracking-widest text-aura-primary-fixed mb-5">
              EXPLORE
            </h6>
            <ul className="space-y-3 text-xs text-white/65 font-light">
              <li><a href="#story" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#featured" className="hover:text-white transition-colors">Masterwork Series</a></li>
              <li><a href="#collection" className="hover:text-white transition-colors">Specialty Menu</a></li>
              <li><a href="#subscriptions" className="hover:text-white transition-colors">Coffee Club</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h6 className="font-sans text-[10px] font-bold uppercase tracking-widest text-aura-primary-fixed mb-5">
              SUPPORT
            </h6>
            <ul className="space-y-3 text-xs text-white/65 font-light">
              <li><a href="#" className="hover:text-white transition-colors">Carbon Shipping</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns & Tastes</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Artisanal Wholesale</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Flagship Lounge</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-5">
            <h6 className="font-sans text-[10px] font-bold uppercase tracking-widest text-aura-primary-fixed">
              NEWSLETTER
            </h6>
            <p className="text-xs text-white/60 leading-relaxed font-light">
              Join the distinguished AY STACK circle for first priority releases, secret micro-lots, and roasting insights.
            </p>

            {!isNewsletterSubscribed ? (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col space-y-3">
                <input 
                  type="email" 
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter email to join the circle..."
                  className="bg-transparent border-b border-white/20 py-2.5 text-xs focus:border-aura-primary-fixed-dim focus:ring-0 outline-none transition-all placeholder:text-white/30"
                />
                <button 
                  type="submit" 
                  className="font-sans text-[10px] font-bold uppercase tracking-widest text-aura-primary-fixed-dim text-left hover:translate-x-1.5 transition-transform duration-300"
                >
                  Join the Circle →
                </button>
              </form>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white/5 border border-white/10 p-4 rounded-xl text-xs text-aura-primary-fixed-dim"
              >
                ✓ You are in the AY STACK Circle. We will send updates occasionally.
              </motion.div>
            )}
          </div>

        </div>

        <div className="mt-20 border-t border-white/5 pt-10 px-4 md:px-12 max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 text-white/45">
          <p className="font-sans text-[9px] uppercase tracking-wider font-semibold">
            © {new Date().getFullYear()} AY STACK COFFEE. SLOW CRAFTED ROASTS. | Made by AYVORIX
          </p>
          <div className="flex space-x-6 font-sans text-[9px] uppercase tracking-wider font-semibold">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sustainability Audit</a>
          </div>
        </div>
      </footer>

      {/* Configuration Modals & Drawer */}
      <CoffeeDetailModal 
        item={selectedCoffee} 
        onClose={() => setSelectedCoffee(null)} 
        onAddToCart={handleAddToCart}
      />

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemove={handleRemoveFromCart}
        onClear={handleClearCart}
      />

      <ReservationModal 
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      <SubscriptionModal 
        tier={selectedSubscription}
        isOpen={selectedSubscription !== null}
        onClose={() => setSelectedSubscription(null)}
      />

    </div>
  );
}
