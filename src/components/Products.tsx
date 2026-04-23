import { motion } from 'motion/react';
import { ShoppingCart, Star } from 'lucide-react';

const PRODUCTS = [
  {
    id: 1,
    name: "Red Bull Energy",
    type: "Original",
    price: "$2.99",
    color: "from-[#0038A8] to-[#000B47]",
    image: "https://picsum.photos/seed/can1/600/800"
  },
  {
    id: 2,
    name: "Sugarfree",
    type: "Zero Sugar",
    price: "$2.99",
    color: "from-blue-400 to-blue-600",
    image: "https://picsum.photos/seed/can2/600/800"
  },
  {
    id: 3,
    name: "Red Edition",
    type: "Watermelon",
    price: "$3.49",
    color: "from-red-600 to-red-900",
    image: "https://picsum.photos/seed/can3/600/800"
  },
  {
    id: 4,
    name: "The Tropical",
    type: "Yellow Edition",
    price: "$3.49",
    color: "from-yellow-400 to-rb-gold",
    image: "https://picsum.photos/seed/can4/600/800"
  }
];

export default function Products({ onAddToCart }: { onAddToCart?: () => void }) {
  return (
    <section id="products" className="py-32 bg-dark-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-rb-gold font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">Product Lineup</span>
          <h2 className="font-display font-black text-5xl md:text-7xl uppercase italic tracking-tighter mb-6 skew-x-custom">
            Fuel Your <span className="text-rb-red">Passion</span>
          </h2>
          <p className="max-w-2xl mx-auto text-neutral-400 text-lg">
            Whether you need a physical boost or a mental edge, our signature formulas are designed to give you wiiings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-24">
          {PRODUCTS.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ y: -10 }}
              className="relative group glass-panel p-6"
            >
              <div className="relative flex flex-col items-center">
                {/* Product Image Placeholder (Can Shape) */}
                <motion.div 
                  className="w-40 h-64 mb-8 relative rounded-sm overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700"
                >
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black uppercase rotate-90 opacity-40">
                    {product.type}
                  </div>
                </motion.div>

                <div className="text-center w-full">
                  <h3 className="font-display font-black text-xl uppercase tracking-tighter mb-1 italic">
                    {product.name}
                  </h3>
                  <p className="text-neutral-500 text-[10px] font-black uppercase tracking-widest mb-6">
                    {product.type}
                  </p>
                  
                  <button 
                    className="bg-rb-red text-white w-full py-4 skew-x-custom font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 transition-all hover:bg-neutral-100 hover:text-black cursor-pointer"
                    onClick={onAddToCart}
                  >
                    <span className="inline-block skew-x-inverse flex items-center gap-2">
                       Add to Cart
                       <ShoppingCart size={12} />
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
