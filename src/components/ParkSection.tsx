import { motion } from 'framer-motion';
import { Mountain, Cloud, Camera, Star, Coffee, FireExtinguisher, Compass, Map } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

import img1 from '@/assets/655452621_122158723286661879_1118242892969451747_n.jpg';
import img2 from '@/assets/660476707_122159197112661879_4907962449682258227_n.jpg';
import img3 from '@/assets/672674701_122160279116661879_5005269103011764134_n.jpg';

const activities = [
  { icon: Cloud, en: 'Cloud Watching', bn: 'মেঘ দর্শন' },
  { icon: Mountain, en: 'Hill Trekking', bn: 'পাহাড় ট্র্যাকিং' },
  { icon: Star, en: 'Stargazing', bn: 'তারা দেখা' },
  { icon: Camera, en: 'Nature Photography', bn: 'প্রকৃতি ফটোগ্রাফি' },
  { icon: Coffee, en: 'Hilltop BBQ', bn: 'হিলটপ বারবিকিউ' },
  { icon: FireExtinguisher, en: 'Campfire', bn: 'ক্যাম্পফায়ার' },
  { icon: Compass, en: 'Guided Tours', bn: 'গাইডেড ট্যুর' },
  { icon: Map, en: 'Tribal Village Visit', bn: 'উপজাতীয় গ্রাম দর্শন' },
];

const ParkSection = () => {
  const { t } = useLanguage();

  return (
    <section id="park" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block text-accent text-sm font-semibold tracking-widest uppercase mb-3">
            {t('Activities & Experiences', 'এক্টিভিটিজ এবং অভিজ্ঞতা')}
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t('Discover the Wild Beauty', 'বন্য সৌন্দর্য আবিষ্কার করুন')}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t(
              "Immerse yourself in nature with our curated hilltop experiences.",
              'আমাদের বিশেষ হিলটপ অভিজ্ঞতার সাথে নিজেকে প্রকৃতির মাঝে ভাসিয়ে দিন।'
            )}
          </p>
        </motion.div>

        {/* Image gallery */}
        <div className="grid md:grid-cols-3 gap-4 max-w-6xl mx-auto mb-14">
          {[img1, img2, img3].map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl overflow-hidden shadow-xl aspect-[4/3] group"
            >
              <img
                src={img}
                alt={t('Megher Aranye Camp Wild Activity', 'মেঘের অরণ্যে ক্যাম্প ওয়াইল্ড এক্টিভিটি')}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>

        {/* Activities grid */}
        <div className="max-w-5xl mx-auto mb-14">
          <h3 className="font-display text-2xl font-bold text-foreground text-center mb-8">
            {t('Featured Activities', 'প্রধান এক্টিভিটিসমূহ')}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {activities.map((activity, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="bg-card rounded-xl p-5 text-center shadow-sm hover:shadow-lg border border-border/50 transition-all"
              >
                <activity.icon className="text-accent mx-auto mb-3" size={32} />
                <p className="text-sm font-semibold text-foreground">{t(activity.en, activity.bn)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParkSection;

