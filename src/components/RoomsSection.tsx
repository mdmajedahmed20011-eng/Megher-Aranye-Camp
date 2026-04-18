import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import tentImage1 from '@/assets/637789667_122155831994661879_8987974032689599592_n.jpg';
import tentImage2 from '@/assets/639534660_122156084606661879_5298112090276484472_n.jpg';
import cottageNight from '@/assets/649628032_122157352034661879_1278161946112609857_n.jpg';

interface Room {
  id: string;
  name_en: string;
  name_bn: string;
  description_en: string | null;
  description_bn: string | null;
  price: number;
  image_url: string | null;
  features: string[] | null;
}

const fallbackImages = [tentImage1, tentImage2, cottageNight];

const fallbackRooms: Room[] = [
  {
    id: '1',
    name_en: 'Standard Tent Stay',
    name_bn: 'স্ট্যান্ডার্ড টেন্ট প্যাকেজ',
    description_en: 'Comfortable hill camping experience with basic amenities and scenic views.',
    description_bn: 'পাহাড়ের চূড়ায় ক্যাম্পিংয়ের দারুণ অভিজ্ঞতা এবং নান্দনিক ভিউ।',
    price: 1200,
    image_url: null,
    features: ['Standard Tent', 'Blanket', 'Pillow', 'Common Washroom'],
  },
  {
    id: '2',
    name_en: 'Premium Tent Package',
    name_bn: 'প্রিমিয়াম টেন্ট প্যাকেজ',
    description_en: 'Premium tent accommodation perfect for friends and couples.',
    description_bn: 'বন্ধু বা কাপলদের জন্য উপযুক্ত প্রিমিয়াম টেন্ট ব্যবস্থা।',
    price: 1300,
    image_url: null,
    features: ['Premium Tent', 'BBQ Facility', 'Campfire', 'Scenic View'],
  },
  {
    id: '3',
    name_en: 'Hilltop Cottage',
    name_bn: 'হিলটপ কটেজ',
    description_en: 'Private hilltop cottage stay with attached bath and greater comfort.',
    description_bn: 'প্রাইভেট হিলটপ কটেজ, এটাচড বাথরুমসহ বাড়তি আরামের ব্যবস্থা।',
    price: 1400,
    image_url: null,
    features: ['Cottage', 'Attached Bath', 'Balcony', 'King Bed'],
  },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.15 } } };
const item = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const RoomsSection = () => {
  const { t } = useLanguage();
  const [rooms, setRooms] = useState<Room[]>(fallbackRooms);

  useEffect(() => {
    const fetchRooms = async () => {
      const { data } = await supabase
        .from('rooms')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });

      if (data && data.length > 0) {
        setRooms(data);
      }
    };
    fetchRooms();
  }, []);

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  const formatPrice = (price: number) => `৳${price.toLocaleString()}`;

  return (
    <section id="rooms" className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-accent text-sm font-semibold tracking-widest uppercase mb-3">
            {t('Stay With Us', 'আমাদের সাথে থাকুন')}
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t('Packages & Cottages', 'প্যাকেজ ও কটেজসমূহ')}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t(
              'Authentic camping experiences and warm cottages on top of the clouds',
              'মেঘের উপরে দারুণ ক্যাম্পিং অভিজ্ঞতা এবং আরামদায়ক কটেজ'
            )}
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {rooms.map((room, i) => (
            <motion.div
              key={room.id}
              variants={item}
              className="group bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-border/50"
            >
              <div className="relative h-56 lg:h-64 overflow-hidden">
                <img
                  src={room.image_url || fallbackImages[i % fallbackImages.length]}
                  alt={t(room.name_en, room.name_bn)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  {formatPrice(room.price)} / {t('night', 'রাত')}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {t(room.name_en, room.name_bn)}
                  </h3>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={12} className="fill-accent text-accent" />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground text-xs mb-3 leading-relaxed">
                  {t(room.description_en || '', room.description_bn || '')}
                </p>
                {room.features && room.features.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-5">
                    {room.features.map((feature, j) => (
                      <span key={j} className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground">
                        {feature}
                      </span>
                    ))}
                  </div>
                )}
                <Button
                  onClick={scrollToBooking}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {t('Book Now', 'বুক করুন')}
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default RoomsSection;
