import { CoffeeItem } from '../types';
import { Plus, Eye } from 'lucide-react';
import { motion } from 'motion/react';

interface CoffeeCardProps {
  item: CoffeeItem;
  onSelect: (item: CoffeeItem) => void;
  onQuickAdd: (item: CoffeeItem) => void;
}

export default function CoffeeCard({ item, onSelect, onQuickAdd }: CoffeeCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="group relative flex flex-col justify-between"
    >
      <div>
        {/* Image Frame */}
        <div className="relative overflow-hidden rounded-xl bg-aura-surface-container mb-6 aspect-square shadow-sm">
          <img 
            src={item.image} 
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
            loading="lazy"
          />

          
          {/* Overlay Actions */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
            <button 
              onClick={() => onSelect(item)}
              className="bg-white/90 text-aura-primary p-3 rounded-full hover:bg-white hover:scale-110 transition-all shadow-md"
              title="View Details"
            >
              <Eye size={20} />
            </button>
            <button 
              onClick={() => onQuickAdd(item)}
              className="bg-aura-primary text-white p-3 rounded-full hover:bg-aura-secondary hover:scale-110 transition-all shadow-md"
              title="Quick Add to Cart"
            >
              <Plus size={20} />
            </button>
          </div>

          <div className="absolute top-4 right-4">
            <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full font-sans text-[10px] text-aura-primary border border-white/20 font-bold uppercase tracking-wider">
              {item.roast} Roast
            </span>
          </div>
        </div>

        {/* Info Header */}
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="font-sans text-[10px] text-aura-secondary uppercase tracking-widest font-bold mb-1">
              {item.origin}
            </p>
            <h3 
              onClick={() => onSelect(item)}
              className="font-serif text-[24px] text-aura-primary hover:text-aura-secondary cursor-pointer transition-colors leading-tight"
            >
              {item.name}
            </h3>
          </div>
          <span className="font-serif text-xl font-medium text-aura-primary">
            ${item.price.toFixed(2)}
          </span>
        </div>

        {/* Description & Notes */}
        <p className="font-sans text-xs text-aura-on-surface-variant line-clamp-2 mb-3 leading-relaxed">
          {item.desc}
        </p>
        
        <p className="font-sans text-[11px] text-aura-outline italic mb-4">
          Notes: <span className="text-aura-primary not-italic font-medium">{item.notes}</span>
        </p>
      </div>

      {/* Strength Indicator & Bottom Action */}
      <div className="mt-auto">
        <div className="w-full bg-aura-outline-variant h-[2px] mb-2 relative rounded-full">
          <div 
            className="bg-aura-secondary h-full transition-all duration-1000 rounded-full" 
            style={{ width: item.strength }}
          ></div>
        </div>
        
        <div className="flex justify-between items-center text-[10px] uppercase tracking-wider text-aura-outline font-bold">
          <span>Intensity Level</span>
          <span className="text-aura-primary font-mono">{item.strength}</span>
        </div>

        <button 
          onClick={() => onSelect(item)}
          className="mt-4 w-full py-2 bg-aura-surface-container hover:bg-aura-primary hover:text-white text-aura-primary rounded-lg text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2"
        >
          Customize & Purchase
        </button>
      </div>
    </motion.div>
  );
}
