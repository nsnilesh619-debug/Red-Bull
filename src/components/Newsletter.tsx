import { motion } from 'motion/react';
import { Send, CheckCircle2 } from 'lucide-react';
import { useState, FormEvent } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section className="py-40 bg-rb-red relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-red-400 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-red-400 rounded-full blur-[150px] translate-y-1/3 -translate-x-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16">
          <div>
            <h2 className="font-display font-black text-5xl md:text-8xl uppercase tracking-tighter leading-none italic mb-8">
              Join the <br />
              <span className="text-dark">Alliance.</span>
            </h2>
            <p className="text-white/80 text-xl font-medium max-w-lg">
              Get early access to event tickets, exclusive athlete content, and the latest gear drops.
            </p>
          </div>

          <div className="glass-panel p-8 md:p-12 relative skew-x-custom">
            <div className="skew-x-inverse">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black tracking-widest text-neutral-500">Your Email Address</label>
                    <div className="relative">
                      <input 
                        type="email" 
                        required
                        placeholder="nilesh@redbull.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 py-6 px-8 text-white focus:outline-none focus:border-rb-red transition-all text-lg"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-rb-red text-white py-6 font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all hover:bg-red-700"
                  >
                    Subscribe Now
                    <Send size={18} />
                  </button>

                  <p className="text-[10px] text-neutral-600 text-center uppercase tracking-widest">
                    By subscribing, you agree to our Terms of Service.
                  </p>
                </form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 size={40} className="text-white" />
                  </div>
                  <h3 className="text-3xl font-black uppercase italic mb-2">You're In!</h3>
                  <p className="text-neutral-400">Prepare for wiiings in your inbox.</p>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
