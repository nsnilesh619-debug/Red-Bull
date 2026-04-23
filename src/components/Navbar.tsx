import { motion } from 'motion/react';
import { Menu, X, Search, ShoppingBag } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar({ cartCount = 0, onAction }: { cartCount?: number, onAction?: (s: string) => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Events', href: '#events' },
    { name: 'Athletes', href: '#athletes' },
    { name: 'Products', href: '#products' },
    { name: 'TV', href: '#tv' },
  ];

  return (
    <nav 
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-dark/90 backdrop-blur-md py-3 border-b border-white/10' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-rb-red rounded-full flex items-center justify-center p-1 group-hover:scale-110 transition-transform">
               {/* Simplified Logo representation */}
               <div className="relative w-full h-full">
                  <div className="absolute top-1/2 left-0 -translate-y-1/2 w-4 h-4 bg-rb-gold rounded-full blur-[1px]" />
                  <div className="absolute top-1/2 right-0 -translate-y-1/2 w-4 h-4 bg-rb-gold rounded-full blur-[1px]" />
               </div>
            </div>
            <span className="font-display font-black text-2xl tracking-tighter uppercase italic">
              Red Bull
            </span>
          </a>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="text-xs font-bold uppercase tracking-widest text-neutral-400 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            className="p-2 text-neutral-400 hover:text-white transition-colors"
            onClick={() => onAction?.('Search')}
          >
            <Search size={20} />
          </button>
          <button 
            className="p-2 text-neutral-400 hover:text-white transition-colors relative"
            onClick={() => onAction?.('Cart')}
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-rb-red text-white text-[8px] flex items-center justify-center rounded-full font-black">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            className="md:hidden p-2 text-neutral-400 hover:text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <button 
            className="hidden md:block bg-rb-red text-white px-8 py-3 skew-x-custom font-black uppercase text-xs tracking-widest transition-all hover:bg-red-700"
            onClick={() => onAction?.('Get Wings')}
          >
            <span className="inline-block skew-x-inverse">Get Wings</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-dark-surface border-b border-white/10 p-6 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="text-lg font-bold uppercase tracking-widest text-white/70 hover:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="bg-rb-red text-white w-full py-4 rounded-sm font-bold uppercase text-sm tracking-widest mt-4">
              Get Wings
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
