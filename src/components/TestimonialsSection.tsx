import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';

interface Review {
  name: string;
  rating: number;
  text_en: string;
  text_bn: string;
  location_en: string | null;
  location_bn: string | null;
}

const fallbackReviews: Review[] = [
  {
    name: 'Rahim Uddin',
    rating: 5,
    text_en: 'Beautiful resort with so many rides for kids. Whole family enjoyed a full day. Cottages are clean and the staff is friendly.',
    text_bn: 'বাচ্চাদের জন্য অনেক রাইডসহ সুন্দর রিসোর্ট। পুরো পরিবার একটি পূর্ণ দিন উপভোগ করেছে। কটেজ পরিষ্কার এবং স্টাফ আন্তরিক।',
    location_en: 'Dhaka',
    location_bn: 'ঢাকা',
  },
  {
    name: 'Farzana Akter',
    rating: 4,
    text_en: 'A peaceful escape just outside Jamalpur city. The garden, fountain and rides are a perfect mix. Food at the restaurant was tasty.',
    text_bn: 'জামালপুর শহরের বাইরে একটি শান্তিপূর্ণ পরিবেশ। বাগান, ঝর্ণা ও রাইড একটি নিখুঁত সমন্বয়। রেস্টুরেন্টের খাবার সুস্বাদু ছিল।',
    location_en: 'Mymensingh',
    location_bn: 'ময়মনসিংহ',
  },
  {
    name: 'Sohel Mahmud',
    rating: 4,
    text_en: 'We hosted our wedding here at the convention center. Great venue, ample parking and a memorable experience for guests.',
    text_bn: 'আমরা এখানে কনভেনশন সেন্টারে বিয়ের অনুষ্ঠান করেছি। চমৎকার ভেন্যু, প্রশস্ত পার্কিং এবং অতিথিদের জন্য স্মরণীয় অভিজ্ঞতা।',
    location_en: 'Jamalpur',
    location_bn: 'জামালপুর',
  },
];

const TestimonialsSection = () => {
  const { t } = useLanguage();
  const [reviews, setReviews] = useState<Review[]>(fallbackReviews);

  useEffect(() => {
    const fetchReviews = async () => {
      const { data } = await supabase
        .from('testimonials')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (data && data.length > 0) {
        setReviews(data);
      }
    };
    fetchReviews();
  }, []);

  return (
    <section id="testimonials" className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t('Guest Reviews', 'অতিথিদের মতামত')}
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className={i < 4 ? 'fill-accent text-accent' : 'fill-accent/20 text-accent/30'} />
              ))}
            </div>
            <span className="text-foreground font-bold text-lg">4.1</span>
            <span className="text-muted-foreground">— {t('Google Reviews', 'গুগল রিভিউ')}</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.slice(0, 3).map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card rounded-2xl p-6 shadow-md border border-border/50 relative"
            >
              <Quote className="text-accent/20 absolute top-4 right-4" size={32} />
              <div className="flex gap-0.5 mb-3">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} size={14} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed italic">
                "{t(review.text_en, review.text_bn)}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{review.name}</p>
                  <p className="text-muted-foreground text-xs">{t(review.location_en || '', review.location_bn || '')}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
