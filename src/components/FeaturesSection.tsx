import { motion } from 'framer-motion';
import { Wifi, Coffee, UtensilsCrossed, Baby, Heart, BellRing, ParkingCircle, ShieldCheck, Bath, Tv, Building2, Trees } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const features = [
  { icon: Trees, en: 'Nature Stay', bn: 'প্রকৃতির মাঝে থাকা', descEn: 'Immersive camping experience in the serene hills.', descBn: 'নিরিবিলি পাহাড়ে রোমাঞ্চকর ক্যাম্পিংয়ের অভিজ্ঞতা।' },
  { icon: UtensilsCrossed, en: 'Campfire & BBQ', bn: 'ক্যাম্পফায়ার ও বারবিকিউ', descEn: 'Enjoy warm campfires and delicious BBQ at the peak.', descBn: 'চূড়ায় উষ্ণ ক্যাম্পফায়ার এবং সুস্বাদু বারবিকিউ উপভোগ করুন।' },
  { icon: Coffee, en: 'Dining Facility', bn: 'খাবারের ব্যবস্থা', descEn: 'Fresh local food available for all our guests.', descBn: 'আমাদের সকল অতিথিদের জন্য সতেজ স্থানীয় খাবারের ব্যবস্থা।' },
  { icon: Heart, en: 'Couple & Family Friendly', bn: 'কাপল ও ফ্যামিলি ফ্রেন্ডলি', descEn: 'Safe and peaceful environment for couples and families.', descBn: 'পরিবার এবং কাপলদের জন্য নিরাপদ এবং শান্ত পরিবেশ।' },
  { icon: Wifi, en: 'Free Wi-Fi', bn: 'ফ্রি ওয়াই-ফাই', descEn: 'Stay connected with high-speed internet in the hills.', descBn: 'পাহাড়েও হাই-স্পিড ইন্টারনেটের সাথে যুক্ত থাকুন।' },
  { icon: ParkingCircle, en: 'Safe Parking', bn: 'নিরাপদ পার্কিং', descEn: 'Secure parking space available at the base.', descBn: 'পাহাড়ের নিচে নিরাপদ পার্কিংয়ের সুবিধা।' },
  { icon: Bath, en: 'Clean Washrooms', bn: 'পরিষ্কার বাথরুম', descEn: 'Hygienic and well-maintained washrooms with water supply.', descBn: 'পানি সরবরাহসহ পরিষ্কার এবং স্বাস্থ্যকর বাথরুম।' },
  { icon: ShieldCheck, en: '24/7 Security', bn: 'সার্বক্ষণিক নিরাপত্তা', descEn: 'Full security monitoring for a worry-free stay.', descBn: 'চিন্তামুক্ত অবস্থানের জন্য সম্পূর্ণ নিরাপত্তা ব্যবস্থা।' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const FeaturesSection = () => {
  const { t } = useLanguage();

  return (
    <section id="features" className="py-20 lg:py-28 bg-secondary/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t('Camp Amenities', 'ক্যাম্পের সুবিধাসমূহ')}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t(
              'Everything you need for a comfortable and adventurous stay on the hilltop',
              'পাহাড়ের চূড়ায় আরামদায়ক এবং রোমাঞ্চকর থাকার জন্য যা যা প্রয়োজন'
            )}
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6 max-w-6xl mx-auto"
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              variants={item}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group bg-card rounded-xl p-6 text-center shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-accent/15 transition-colors">
                <f.icon className="text-primary group-hover:text-accent transition-colors" size={28} />
              </div>
              <h3 className="font-semibold text-foreground mb-2 text-sm lg:text-base">
                {t(f.en, f.bn)}
              </h3>
              <p className="text-muted-foreground text-xs lg:text-sm leading-relaxed">
                {t(f.descEn, f.descBn)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
