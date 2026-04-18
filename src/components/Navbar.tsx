import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import logo from '@/assets/logo.jpg';

const navItems = [
  { id: 'hero', en: 'Home', bn: 'হোম' },
  { id: 'features', en: 'Facilities', bn: 'সুবিধা' },
  { id: 'rooms', en: 'Packages', bn: 'প্যাকেজ' },
  { id: 'park', en: 'Activities', bn: 'এক্টিভিটিজ' },
  { id: 'gallery', en: 'Gallery', bn: 'গ্যালারি' },
  { id: 'testimonials', en: 'Reviews', bn: 'রিভিউ' },
  { id: 'booking', en: 'Booking', bn: 'বুকিং' },
  { id: 'contact', en: 'Contact', bn: 'যোগাযোগ' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-primary/90 backdrop-blur-xl shadow-2xl' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('hero')}>
            <img src={logo} alt="Megher Aranye Camp Wild" className="w-9 h-9 lg:w-11 lg:h-11 rounded-full object-cover ring-2 ring-accent/60 shadow-lg" />
            <div className="leading-tight">
              <span className="block font-display text-base lg:text-lg font-bold text-white">
                {t('Megher Aranye', 'মেঘের অরণ্যে')}
              </span>
              <span className="block text-[10px] lg:text-xs text-white/70 tracking-widest uppercase">
                {t('Camp Wild', 'ক্যাম্প ওয়াইল্ড')}
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="px-3 py-2 text-sm text-white/80 hover:text-white transition-colors rounded-md hover:bg-white/10"
              >
                {language === 'en' ? item.en : item.bn}
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-white/80 hover:text-white transition-colors rounded-full border border-white/20 hover:border-white/40"
            >
              <Globe size={14} />
              {language === 'en' ? 'বাং' : 'EN'}
            </button>
            <Button
              onClick={() => scrollTo('booking')}
              className="hidden sm:flex bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg font-semibold"
            >
              {t('Book Now', 'বুক করুন')}
            </Button>
            <button
              className="lg:hidden text-white p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-primary/95 backdrop-blur-xl border-t border-white/10"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                >
                  {language === 'en' ? item.en : item.bn}
                </button>
              ))}
              <Button
                onClick={() => scrollTo('booking')}
                className="mt-2 bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {t('Book Now', 'বুক করুন')}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
