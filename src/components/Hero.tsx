import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import { useRef } from 'react';

export default function Hero({ onAction }: { onAction?: (s: string) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <section 
      id="hero"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black"
    >
      <motion.div 
        style={{ y, scale }}
        className="absolute inset-0 z-0 bg-neutral-950"
      >
        <div className="absolute inset-0 athlete-bg opacity-70 z-10" />
        <img 
          src="https://picsum.photos/seed/skydive/1920/1080" 
          alt="Athlete in action"
          className="w-full h-full object-cover opacity-40 grayscale-[0.5]"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 text-left w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="text-rb-gold font-black uppercase tracking-[0.3em] text-sm mb-6 block">
            Live from Utah, USA
          </span>
          <h1 className="font-display font-black text-7xl md:text-[8rem] uppercase leading-[0.82] tracking-tighter mb-8 skew-x-custom italic">
            <span className="block">Gives You</span>
            <span className="block text-rb-red">Wiiings.</span>
          </h1>
          <p className="text-neutral-400 text-lg md:text-xl font-medium mb-12 leading-relaxed max-w-lg">
            Experience the raw energy of Red Bull Rampage. The world's premier freeride mountain bike event returns to the red rocks.
          </p>
          
          <div className="flex flex-wrap items-center gap-6">
            <button 
              className="bg-white text-dark px-12 py-5 font-black uppercase text-sm tracking-widest hover:bg-rb-red hover:text-white transition-all duration-500"
              onClick={() => onAction?.('Watch Live')}
            >
              Watch Live
            </button>
            <button 
              className="border border-white/20 text-white px-12 py-5 font-black uppercase text-sm tracking-widest hover:bg-white/5 transition-colors"
              onClick={() => onAction?.('Full Results')}
            >
              Full Results
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="w-[1px] h-20 bg-gradient-to-b from-white/50 to-transparent relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 80] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-white"
          />
        </div>
      </motion.div>

      {/* Decorative side text */}
      <div className="absolute vertical-text right-10 top-1/2 -translate-y-1/2 opacity-20 hidden lg:block select-none pointer-events-none">
        <span className="text-[10rem] font-display font-black uppercase leading-none tracking-tighter whitespace-nowrap">
          BEYOND HUMAN
        </span>
      </div>
    </section>
  );
}
