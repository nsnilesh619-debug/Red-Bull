import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

const EVENTS = [
  {
    id: 1,
    title: "Air Race",
    location: "Abu Dhabi",
    date: "OCT 2026",
    category: "Racing",
    image: "https://picsum.photos/seed/airplane/800/600",
    description: "The fastest motorsport on the planet returns to the emirates."
  },
  {
    id: 2,
    title: "Red Bull Rampage",
    location: "Utah, USA",
    date: "OCT 2026",
    category: "MTB",
    image: "https://picsum.photos/seed/mtb/800/600",
    description: "Witness the sheer magnitude of freeride mountain biking."
  },
  {
    id: 3,
    title: "Cliff Diving",
    location: "Polignano a Mare",
    date: "SEP 2026",
    category: "Diving",
    image: "https://picsum.photos/seed/diving/800/600",
    description: "Gravity-defying leaps into the Adriatic Sea."
  },
  {
    id: 4,
    title: "Crashed Ice",
    location: "Ottawa, CA",
    date: "DEC 2026",
    category: "Winter",
    image: "https://picsum.photos/seed/ice/800/600",
    description: "Ice cross downhill at breakneck speeds through urban landscapes."
  }
];

export default function Events({ onAction }: { onAction?: (s: string) => void }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', ...new Set(EVENTS.map(e => e.category))];

  const filteredEvents = activeCategory === 'All' 
    ? EVENTS 
    : EVENTS.filter(e => e.category === activeCategory);

  return (
    <section id="events" className="py-32 px-6 bg-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-rb-gold font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">World Tour</span>
            <h2 className="font-display font-black text-5xl md:text-7xl uppercase italic tracking-tighter skew-x-custom">
              Featured <span className="text-white/20">Events</span>
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all skew-x-custom ${
                  activeCategory === cat 
                    ? 'bg-rb-red text-white' 
                    : 'bg-white/5 text-neutral-500 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="inline-block skew-x-inverse">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event) => (
              <motion.div
                layout
                key={event.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -5 }}
                className="group relative event-card"
              >
                <div className="aspect-[16/10] overflow-hidden grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-rb-red text-white px-3 py-1 text-[10px] font-black uppercase tracking-tighter">
                      {event.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[9px] font-black uppercase tracking-widest text-neutral-500">
                      {event.date}
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl uppercase italic mb-1">
                    {event.title}
                  </h3>
                  <p className="text-neutral-400 text-xs mb-6">
                    {event.location}
                  </p>
                  
                  <div className="mt-4 pt-4 border-t border-white/5">
                    <button 
                      onClick={() => onAction?.(`Event: ${event.title}`)}
                      className="text-[10px] font-bold text-rb-gold uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all cursor-pointer"
                    >
                      View Event <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Decorative grid background effect */}
      <div className="absolute inset-0 z-[-1] opacity-5 pointer-events-none">
        <div className="h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>
    </section>
  );
}
