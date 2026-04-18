import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Facebook } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const ContactSection = () => {
  const { t } = useLanguage();

  const cards = [
    {
      icon: Phone,
      titleEn: 'Call Us',
      titleBn: 'ফোন করুন',
      infoEn: '01865-491070',
      infoBn: '০১৮৬৫-৪৯১০৭০',
      href: 'tel:+8801865491070',
    },
    {
      icon: Mail,
      titleEn: 'Email Us',
      titleBn: 'ইমেইল করুন',
      infoEn: 'tourcommandosbd491070@gmail.com',
      infoBn: 'tourcommandosbd491070@gmail.com',
      href: 'mailto:tourcommandosbd491070@gmail.com',
    },
    {
      icon: MapPin,
      titleEn: 'Visit Us',
      titleBn: 'আমাদের দেখুন',
      infoEn: 'Near Marayan Tong, Alikadam, Bandarban',
      infoBn: 'মারায়ান তং, আলীকদম, বান্দরবান',
      href: 'https://maps.app.goo.gl/edpU8Rebs7YKiAyHA',
    },
    {
      icon: Facebook,
      titleEn: 'Follow on Facebook',
      titleBn: 'ফেসবুকে ফলো করুন',
      infoEn: '/MegherAranye',
      infoBn: '/MegherAranye',
      href: 'https://www.facebook.com/profile.php?id=61569856371436',
    },
  ];

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t('Get In Touch', 'যোগাযোগ করুন')}
          </h2>
          <p className="text-muted-foreground text-lg">
            {t('We are here to help — book, inquire or plan your event', 'আমরা আপনাকে সাহায্য করতে প্রস্তুত — বুকিং, জিজ্ঞাসা বা ইভেন্ট পরিকল্পনা')}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {cards.map((card, i) => (
            <motion.a
              key={i}
              href={card.href}
              target={card.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-card rounded-2xl p-6 text-center shadow-md border border-border/50 hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                <card.icon className="text-accent" size={24} />
              </div>
              <h3 className="font-semibold text-foreground mb-2 text-sm">{t(card.titleEn, card.titleBn)}</h3>
              <p className="text-muted-foreground text-xs break-words">{t(card.infoEn, card.infoBn)}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
