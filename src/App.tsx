/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Events from './components/Events';
import Products from './components/Products';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [notifications, setNotifications] = useState<{id: number, message: string}[]>([]);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const addToCart = () => {
    setCartCount(prev => prev + 1);
    addNotification("Added to cart!");
  };

  const addNotification = (message: string) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  };

  const handleAction = (action: string) => {
    if (action === 'Watch Live') {
      setIsVideoOpen(true);
    } else {
      addNotification(`${action} clicked!`);
    }
  };

  return (
    <div className="relative selection:bg-rb-red selection:text-white">
      <Navbar cartCount={cartCount} onAction={handleAction} />
      
      <main>
        <Hero onAction={handleAction} />
        
        {/* Statistics / Impact Section */}
        <section className="py-24 bg-dark overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              {[
                { label: "Active Events", value: "350+" },
                { label: "Elite Athletes", value: "800+" },
                { label: "Countries", value: "170+" },
                { label: "Social Reach", value: "125M+" },
              ].map((stat, i) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <p className="text-rb-gold text-4xl md:text-5xl font-display font-black italic mb-2 skew-x-custom">{stat.value}</p>
                  <p className="text-neutral-500 text-[10px] font-black uppercase tracking-[0.2em]">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Events onAction={handleAction} />
        
        {/* Quote / Vision Section */}
        <section className="py-40 bg-dark relative flex items-center justify-center overflow-hidden">
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display font-black text-4xl md:text-7xl text-white uppercase italic leading-tight tracking-tighter mb-12 skew-x-custom">
                "The only thing that <span className="text-rb-red">limits</span> you is your <span className="text-rb-gold underline-offset-8">imagination.</span>"
              </h2>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-px bg-white/20" />
                <span className="text-white/40 uppercase tracking-[0.4em] font-black text-[10px]">Spirit of Red Bull</span>
                <div className="w-12 h-px bg-white/20" />
              </div>
            </motion.div>
          </div>
          
          {/* Background large text */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none select-none overflow-hidden">
            <span className="text-[40vw] font-display font-black uppercase italic whitespace-nowrap">
              NO LIMITS
            </span>
          </div>
        </section>

        <Products onAddToCart={addToCart} />
        
        <Newsletter />
      </main>

      <Footer onAction={handleAction} />
      
      {/* Scroll Progress Bar at the bottom */}
      <motion.div 
        className="fixed bottom-0 left-0 right-0 h-1 bg-rb-red z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Notifications Overlay */}
      <div className="fixed top-24 right-6 z-[100] flex flex-col gap-3">
        <AnimatePresence>
          {notifications.map(n => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-rb-red text-white px-6 py-3 font-black uppercase text-[10px] tracking-widest skew-x-custom shadow-2xl"
            >
              <span className="inline-block skew-x-inverse">
                {n.message}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-12"
          >
            <div 
              className="absolute inset-0 bg-black/95 backdrop-blur-2xl" 
              onClick={() => setIsVideoOpen(false)}
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-6xl aspect-video bg-dark border border-white/10 shadow-2xl overflow-hidden"
            >
              <button 
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/10 hover:bg-rb-red text-white flex items-center justify-center transition-all group"
              >
                <X className="group-hover:rotate-90 transition-transform" />
              </button>
              
              <iframe 
                className="w-full h-full"
                src="https://www.youtube.com/embed/5qanlirrRWs?autoplay=1&mute=0" 
                title="Red Bull Rampage"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

