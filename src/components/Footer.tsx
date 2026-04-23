import { Instagram, Twitter, Youtube, Facebook, Globe } from 'lucide-react';

export default function Footer({ onAction }: { onAction?: (s: string) => void }) {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Navigation",
      links: ["Events", "Athletes", "TV", "Products", "Stories"]
    },
    {
      title: "Company",
      links: ["About Us", "Contact", "Media", "Business", "Careers"]
    },
    {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Use", "Trademark", "Cookie Policy"]
    }
  ];

  return (
    <footer className="bg-dark border-t border-white/5 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-24">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-8">
              <span className="font-display font-black text-3xl tracking-tighter uppercase italic">
                Red Bull
              </span>
            </a>
            <p className="text-white/40 max-w-sm mb-10 leading-relaxed">
              For over 30 years, Red Bull has been giving wings to people and ideas. Whether you're an athlete, an artist, or an entrepreneur, we're here to fuel your ambition.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Youtube, Facebook].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-rb-red hover:text-white transition-all transform hover:-translate-y-1"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">
                {section.title}
              </h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link}>
                    <button 
                      onClick={() => onAction?.(link)}
                      className="text-white/40 hover:text-rb-red text-sm transition-colors uppercase tracking-widest font-medium cursor-pointer"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-white/20">
            <span>© {currentYear} Red Bull</span>
            <span className="hidden md:block w-px h-3 bg-white/10" />
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
            <a href="#" className="hover:text-white transition-colors">Brand Assets</a>
          </div>

          <button 
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors"
            onClick={() => onAction?.('Globe Settings')}
          >
            <Globe size={14} />
            <span>International / English</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
