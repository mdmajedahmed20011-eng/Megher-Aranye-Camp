import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, ExternalLink, Train } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

const MapSection = () => {
  const { t } = useLanguage();

  return (
    <section id="map" className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t('Find Us', 'আমাদের খুঁজুন')}
          </h2>
          <p className="text-muted-foreground text-lg">
            {t('Located near Marayan Tong, Alikadam — surrounded by beautiful clouds and hills', 'মারায়ান তং, আলীকদম এর নিকটে অবস্থিত — সুন্দর মেঘমালার দেশ')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 rounded-2xl overflow-hidden shadow-lg h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3701.3732387125306!2d92.31682887483604!3d21.603386665792945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30acb57f00fa56cb%3A0xe37fd6fa8efb8bdf!2zTWVnaGVyIEFyYW55ZSB8IOCnruCnh-Cnj-CnoCDgpongprDgpqPgp43gpq_gp4c!5e0!3m2!1sen!2sbd!4v1714000000000!5m2!1sen!2sbd"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Megher Aranye Camp Wild Location"
            />
          </motion.div>

          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl p-6 lg:p-8 shadow-md border border-border/50 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-primary" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm mb-1">{t('Address', 'ঠিকানা')}</h4>
                  <p className="text-muted-foreground text-sm">
                    {t(
                      'Near Marayan Tong, Alikadam, Bandarban, Bangladesh',
                      'মারায়ান তং, আলীকদম, বান্দরবান, বাংলাদেশ'
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-primary" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm mb-1">{t('Phone', 'ফোন')}</h4>
                  <a href="tel:+8801865491070" className="block text-accent hover:underline text-sm">01865-491070</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="text-primary" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm mb-1">{t('Hours', 'সময়সূচী')}</h4>
                  <p className="text-muted-foreground text-sm">
                    {t('Always Open for Camping', 'ক্যাম্পিংয়ের জন্য সর্বদা খোলা')}<br />
                    {t('Check-in: 12:00 PM', 'চেক-ইন: দুপুর ১২:০০')}<br />
                    {t('Check-out: 11:00 AM', 'চেক-আউট: সকাল ১১:০০')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Train className="text-primary" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm mb-1">{t('How to Reach', 'যেভাবে আসবেন')}</h4>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {t(
                      'From Dhaka: Take any bus to Chakaria, then catch a local transport (Chander Gari/Jeep) to Alikadam, then reach Marayan Tong.',
                      'ঢাকা থেকে চকরিয়া হয়ে আলীকদমে আসার পর চান্দের গাড়ি বা জিপে করে মারায়ান তং আসা যায়।'
                    )}
                  </p>
                </div>
              </div>
            </div>

            <Button
              asChild
              className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
            >
              <a href="https://maps.app.goo.gl/edpU8Rebs7YKiAyHA" target="_blank" rel="noopener noreferrer">
                <ExternalLink size={16} />
                {t('Open in Google Maps', 'Google Maps-এ দেখুন')}
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
