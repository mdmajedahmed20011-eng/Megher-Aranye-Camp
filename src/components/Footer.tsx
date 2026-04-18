import { Facebook, Phone, MapPin, Mail } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import logo from '@/assets/luis-logo.jpg';

const navItems = [
  { id: 'hero', en: 'Home', bn: 'হোম' },
  { id: 'features', en: 'Facilities', bn: 'সুবিধাসমূহ' },
  { id: 'rooms', en: 'Packages', bn: 'প্যাকেজ' },
  { id: 'park', en: 'Activities', bn: 'এক্টিভিটিজ' },
  { id: 'gallery', en: 'Gallery', bn: 'গ্যালারি' },
  { id: 'booking', en: 'Booking', bn: 'বুকিং' },
];

const Footer = () => {
  const { t, language } = useLanguage();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Megher Aranye Logo" className="w-12 h-12 rounded-full object-cover ring-2 ring-accent/60" />
              <div>
                <span className="block font-display text-lg font-bold">{t('Megher Aranye', 'মেঘের অরণ্যে')}</span>
                <span className="block text-xs text-primary-foreground/70 tracking-widest uppercase">{t('Camp Wild', 'ক্যাম্প ওয়াইল্ড')}</span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              {t(
                'A hilltop camping resort at Marayan Tong, Alikadam, Bandarban. Authentic tents and cottages above the clouds.',
                'মারায়ান তং, আলীকদম, বান্দরবানে অবস্থিত একটি হিলটপ ক্যাম্পিং রিসোর্ট। মেঘের উপরে দারুণ টেন্ট ও কটেজ।'
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">{t('Quick Links', 'কুইক লিংক')}</h4>
            <div className="grid grid-cols-2 gap-2">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="text-left text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  {language === 'en' ? item.en : item.bn}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">{t('Contact', 'যোগাযোগ')}</h4>
            <div className="space-y-3 text-sm text-primary-foreground/70">
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <a href="tel:+8801865491070" className="hover:text-primary-foreground transition-colors">
                  01865-491070
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} />
                <a href="mailto:tourcommandosbd491070@gmail.com" className="hover:text-primary-foreground transition-colors break-all">
                  tourcommandosbd491070@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                <span>{t('Marayan Tong, Alikadam, Bandarban', 'মারায়ান তং, আলীকদম, বান্দরবান')}</span>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://www.facebook.com/profile.php?id=61569856371436"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-10 pt-6 text-center text-sm text-primary-foreground/50">
          © {new Date().getFullYear()} Megher Aranye Camp Wild. {t('All rights reserved.', 'সর্বস্বত্ব সংরক্ষিত।')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
