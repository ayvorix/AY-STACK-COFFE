import { useState, useEffect } from 'react';
import { CoffeeItem, CartItem } from '../types';
import { X, Minus, Plus, ShoppingBag, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CoffeeDetailModalProps {
  item: CoffeeItem | null;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}

const GRIND_OPTIONS = [
  { id: 'whole-bean', label: 'Whole Bean', desc: 'Freshly roasted whole beans for your own burr grinder' },
  { id: 'espresso', label: 'Espresso', desc: 'Fine grind optimized for commercial or home espresso extractors' },
  { id: 'filter', label: 'Drip Filter', desc: 'Medium-coarse grind for drip machines, pour-overs, or AeroPress' },
  { id: 'french-press', label: 'French Press', desc: 'Coarse grind optimized for full immersion metal filters' }
];

const SIZE_OPTIONS = [
  { id: '250g', label: '250g', priceAdd: 0, desc: 'Perfect tasting size' },
  { id: '500g', label: '500g', priceAdd: 12.00, desc: 'Great value for daily ritual' },
  { id: '1kg', label: '1kg', priceAdd: 25.50, desc: 'Keep your pantry fully stocked' }
];

export default function CoffeeDetailModal({ item, onClose, onAddToCart }: CoffeeDetailModalProps) {
  const [selectedGrind, setSelectedGrind] = useState('whole-bean');
  const [selectedSize, setSelectedSize] = useState('250g');
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  // Reset states when item changes
  useEffect(() => {
    if (item) {
      setSelectedGrind('whole-bean');
      setSelectedSize('250g');
      setQuantity(1);
      setIsAdded(false);
    }
  }, [item]);

  if (!item) return null;

  const currentSizeObj = SIZE_OPTIONS.find(s => s.id === selectedSize) || SIZE_OPTIONS[0];
  const unitPrice = item.price + currentSizeObj.priceAdd;
  const totalPrice = unitPrice * quantity;

  const handleAdd = () => {
    const grindObj = GRIND_OPTIONS.find(g => g.id === selectedGrind) || GRIND_OPTIONS[0];
    onAddToCart({
      id: `${item.id}-${selectedGrind}-${selectedSize}`,
      item,
      quantity,
      selectedGrind: grindObj.label,
      selectedSize
    });
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 1200);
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
          className="fixed inset-0 bg-aura-primary/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative bg-aura-surface w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col md:flex-row"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 bg-white/80 hover:bg-white rounded-full text-aura-primary shadow-md transition-all hover:scale-110"
          >
            <X size={18} />
          </button>

          {/* Left Column: Image / Spotlight */}
          <div className="md:w-5/12 bg-aura-primary-container relative min-h-[250px] md:min-h-full">
            <img 
              src={item.image} 
              alt={item.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/20 pointer-events-none" />
            
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-[10px] font-bold tracking-widest uppercase text-aura-primary-fixed mb-2 block">
                {item.origin}
              </span>
              <h2 className="font-serif text-3xl leading-tight mb-2">
                {item.name}
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-white/20 px-3 py-0.5 rounded-full backdrop-blur-sm">
                  {item.roast} Roast
                </span>
                <span className="text-xs font-bold text-aura-primary-fixed-dim">
                  Intensity: {item.strength}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Customization Controls (Scrollable) */}
          <div className="md:w-7/12 p-6 md:p-8 overflow-y-auto custom-scrollbar flex flex-col justify-between max-h-[90vh] md:max-h-[80vh]">
            <div>
              {/* Tasting Profile & Bio */}
              <div className="mb-6">
                <p className="font-sans text-sm text-aura-on-surface-variant leading-relaxed mb-4">
                  {item.desc}
                </p>
                <div className="bg-aura-surface-container p-4 rounded-xl border border-aura-outline-variant/30 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-aura-outline uppercase font-bold tracking-wider block">Tasting Accents</span>
                    <span className="text-sm font-medium text-aura-primary">{item.notes}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-aura-outline uppercase font-bold tracking-wider block">Single Origin</span>
                    <span className="text-sm font-medium text-aura-primary">{item.origin}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-aura-outline uppercase font-bold tracking-wider block">Base Price</span>
                    <span className="text-sm font-medium text-aura-primary">${item.price.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Grid 1: Roast / Grind Options */}
              <div className="mb-6">
                <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-aura-secondary mb-3">
                  1. Select Grind Size
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {GRIND_OPTIONS.map((g) => (
                    <button
                      key={g.id}
                      onClick={() => setSelectedGrind(g.id)}
                      className={`text-left p-3 rounded-xl border transition-all text-xs flex flex-col justify-between h-20 ${
                        selectedGrind === g.id
                          ? 'border-aura-primary bg-aura-primary-container text-white'
                          : 'border-aura-outline-variant hover:border-aura-primary bg-white text-aura-primary'
                      }`}
                    >
                      <span className="font-bold">{g.label}</span>
                      <span className={`text-[10px] line-clamp-2 mt-1 leading-snug ${selectedGrind === g.id ? 'text-aura-on-primary-container/80' : 'text-aura-outline'}`}>
                        {g.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid 2: Bag Weight Selection */}
              <div className="mb-6">
                <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-aura-secondary mb-3">
                  2. Select Bag Volume
                </h4>
                <div className="grid grid-cols-3 gap-3">
                  {SIZE_OPTIONS.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedSize(s.id)}
                      className={`p-3 rounded-xl border transition-all text-center flex flex-col justify-center gap-1 ${
                        selectedSize === s.id
                          ? 'border-aura-primary bg-aura-primary-container text-white'
                          : 'border-aura-outline-variant hover:border-aura-primary bg-white text-aura-primary'
                      }`}
                    >
                      <span className="font-bold text-sm">{s.label}</span>
                      <span className={`text-[10px] ${selectedSize === s.id ? 'text-white/80' : 'text-aura-outline'}`}>
                        {s.priceAdd === 0 ? 'Base' : `+$${s.priceAdd.toFixed(2)}`}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Section: Quantity & Add-to-bag */}
            <div className="pt-6 border-t border-aura-outline-variant/30 mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-aura-surface sticky bottom-0 z-10">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-aura-outline uppercase tracking-wider">Qty</span>
                <div className="flex items-center border border-aura-outline-variant rounded-lg bg-white overflow-hidden shadow-sm">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="p-2 hover:bg-aura-surface-container-low text-aura-primary transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="px-4 font-mono font-bold text-sm text-aura-primary">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="p-2 hover:bg-aura-surface-container-low text-aura-primary transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-4 justify-between sm:justify-end">
                <div className="text-right">
                  <span className="text-[10px] text-aura-outline uppercase font-bold block">Total Amount</span>
                  <span className="font-serif text-2xl font-bold text-aura-primary">${totalPrice.toFixed(2)}</span>
                </div>

                <button
                  onClick={handleAdd}
                  disabled={isAdded}
                  className={`px-6 py-4 rounded-xl text-sm font-bold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 min-w-[160px] ${
                    isAdded 
                      ? 'bg-emerald-600 text-white'
                      : 'bg-aura-primary hover:bg-aura-primary-container text-white hover:scale-105 active:scale-95'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check size={16} /> Added to Bag
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={16} /> Add to Bag
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
