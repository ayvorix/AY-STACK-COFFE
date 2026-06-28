import React, { useState } from 'react';
import { X, Calendar, Clock, Users, Coffee, CheckCircle2, Ticket } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TIME_SLOTS = [
  '09:00 AM', '10:30 AM', '12:00 PM', '01:30 PM', '03:00 PM', '04:30 PM', '06:00 PM', '07:30 PM'
];

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-06-30');
  const [time, setTime] = useState('12:00 PM');
  const [guests, setGuests] = useState('2');
  const [experience, setExperience] = useState('standard'); // standard, tasting, masterclass
  const [specialNotes, setSpecialNotes] = useState('');
  const [isBooked, setIsBooked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsBooked(true);
    }, 1200);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setDate('2026-06-30');
    setTime('12:00 PM');
    setGuests('2');
    setExperience('standard');
    setSpecialNotes('');
    setIsBooked(false);
    onClose();
  };

  if (!isOpen) return null;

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

        {/* Modal Window */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-aura-surface w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden z-10 p-6 md:p-8"
        >
          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-aura-surface-container rounded-full text-aura-primary transition-all hover:scale-110"
          >
            <X size={18} />
          </button>

          {!isBooked ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="text-center">
                <p className="text-[10px] uppercase font-bold tracking-widest text-aura-secondary mb-1">NY Heritage District</p>
                <h3 className="font-serif text-2xl font-bold text-aura-primary">Table & Tasting Reservation</h3>
                <p className="text-xs text-aura-on-surface-variant max-w-sm mx-auto mt-2 leading-relaxed">
                  Join us at our marble flagship bar for a curated sensory journey or slow-brewing masterclass.
                </p>
              </div>

              {/* Personal Details */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-aura-outline mb-1">Your Name</label>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Austen"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-aura-outline-variant focus:border-aura-primary focus:ring-0 outline-none bg-white text-aura-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-wider text-aura-outline mb-1">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-aura-outline-variant focus:border-aura-primary focus:ring-0 outline-none bg-white text-aura-primary"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-wider text-aura-outline mb-1">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@aura-heritage.com"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-aura-outline-variant focus:border-aura-primary focus:ring-0 outline-none bg-white text-aura-primary"
                  />
                </div>
              </div>

              {/* Date, Time, Guests */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-wider text-aura-outline mb-1 flex items-center gap-1">
                    <Calendar size={10} /> Date
                  </label>
                  <input 
                    type="date" 
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-2 py-2 text-xs rounded-lg border border-aura-outline-variant focus:border-aura-primary focus:ring-0 outline-none bg-white text-aura-primary font-mono text-center"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-wider text-aura-outline mb-1 flex items-center gap-1">
                    <Clock size={10} /> Time Slot
                  </label>
                  <select 
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-2 py-2 text-xs rounded-lg border border-aura-outline-variant focus:border-aura-primary focus:ring-0 outline-none bg-white text-aura-primary font-mono text-center"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-wider text-aura-outline mb-1 flex items-center gap-1">
                    <Users size={10} /> Party Size
                  </label>
                  <select 
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-2 py-2 text-xs rounded-lg border border-aura-outline-variant focus:border-aura-primary focus:ring-0 outline-none bg-white text-aura-primary text-center font-bold"
                  >
                    {[1,2,3,4,5,6,7,8].map((num) => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Experience Selection */}
              <div>
                <label className="block text-[9px] font-bold uppercase tracking-wider text-aura-outline mb-2">Select AY Stack Experience</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setExperience('standard')}
                    className={`p-2.5 rounded-lg border text-[11px] font-bold text-center flex flex-col justify-center items-center gap-1 transition-all ${
                      experience === 'standard'
                        ? 'border-aura-primary bg-aura-primary-container text-white'
                        : 'border-aura-outline-variant bg-white hover:border-aura-primary text-aura-primary'
                    }`}
                  >
                    <Coffee size={14} />
                    <span>Lounge Seating</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExperience('tasting')}
                    className={`p-2.5 rounded-lg border text-[11px] font-bold text-center flex flex-col justify-center items-center gap-1 transition-all ${
                      experience === 'tasting'
                        ? 'border-aura-primary bg-aura-primary-container text-white'
                        : 'border-aura-outline-variant bg-white hover:border-aura-primary text-aura-primary'
                    }`}
                  >
                    <Ticket size={14} />
                    <span>Tasting Flight</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExperience('masterclass')}
                    className={`p-2.5 rounded-lg border text-[11px] font-bold text-center flex flex-col justify-center items-center gap-1 transition-all ${
                      experience === 'masterclass'
                        ? 'border-aura-primary bg-aura-primary-container text-white'
                        : 'border-aura-outline-variant bg-white hover:border-aura-primary text-aura-primary'
                    }`}
                  >
                    <Calendar size={14} />
                    <span>Roast Masterclass</span>
                  </button>
                </div>
              </div>

              {/* Special Requirements */}
              <div>
                <label className="block text-[9px] font-bold uppercase tracking-wider text-aura-outline mb-1.5">Special Requests or Allergies</label>
                <textarea 
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  placeholder="I would love to taste the Ethiopian Geisha coffee flight, or celebrate our anniversary with custom espresso shots..."
                  rows={2}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-aura-outline-variant focus:border-aura-primary focus:ring-0 outline-none bg-white text-aura-primary resize-none"
                />
              </div>

              {/* Action */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-aura-primary hover:bg-aura-primary-container disabled:opacity-50 text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2"
              >
                {isSubmitting ? 'Securing your reservation...' : 'Confirm Table Reservation'}
              </button>
            </form>
          ) : (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={36} />
              </div>
              <h3 className="font-serif text-2xl font-bold text-aura-primary">Reservation Secured</h3>
              <p className="text-sm text-aura-on-surface-variant mt-2 max-w-sm mx-auto leading-relaxed">
                Your reservation at AY STACK NY Flagship has been confirmed! An elegant confirmation text has been dispatched.
              </p>

              {/* Invitation Ticket Pass */}
              <div className="my-8 relative bg-white border border-aura-outline-variant/40 rounded-xl overflow-hidden text-left shadow-lg">
                <div className="bg-aura-primary-container text-white px-5 py-4 flex justify-between items-center">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-aura-primary-fixed block tracking-widest">Flagship Invitation</span>
                    <span className="font-serif text-lg font-bold">AY STACK Boutique</span>
                  </div>
                  <Ticket className="text-aura-primary-fixed-dim" size={24} />
                </div>
                <div className="p-5 space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] text-aura-outline uppercase font-bold block">Guest</span>
                      <span className="text-sm font-medium text-aura-primary">{name}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-aura-outline uppercase font-bold block">Experience</span>
                      <span className="text-sm font-medium text-aura-primary capitalize">
                        {experience === 'standard' ? 'Lounge Seating' : experience === 'tasting' ? 'Tasting Flight' : 'Roast Masterclass'}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-aura-outline-variant/10">
                    <div>
                      <span className="text-[9px] text-aura-outline uppercase font-bold block">Date</span>
                      <span className="text-xs font-mono font-bold text-aura-primary">{date}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-aura-outline uppercase font-bold block">Time</span>
                      <span className="text-xs font-mono font-bold text-aura-primary">{time}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-aura-outline uppercase font-bold block">Size</span>
                      <span className="text-xs font-mono font-bold text-aura-primary">{guests} Guests</span>
                    </div>
                  </div>
                </div>

                {/* Ticket side notches */}
                <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-aura-surface border border-aura-outline-variant/40 rounded-full" />
                <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-4 h-4 bg-aura-surface border border-aura-outline-variant/40 rounded-full" />
              </div>

              <button
                onClick={handleReset}
                className="w-full py-4 bg-aura-primary text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-aura-secondary transition-all"
              >
                Close & Return
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
