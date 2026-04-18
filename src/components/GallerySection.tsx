import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';

import img1 from '@/assets/573284476_122146501076661879_2621396490531869332_n.jpg';
import img2 from '@/assets/628479947_122154775694661879_3959764896811132661_n.jpg';
import img3 from '@/assets/637789667_122155831994661879_8987974032689599592_n.jpg';
import img4 from '@/assets/639534660_122156084606661879_5298112090276484472_n.jpg';
import img5 from '@/assets/649628032_122157352034661879_1278161946112609857_n.jpg';
import img6 from '@/assets/655452621_122158723286661879_1118242892969451747_n.jpg';
import img7 from '@/assets/660476707_122159197112661879_4907962449682258227_n.jpg';
import img8 from '@/assets/663024852_122159596118661879_6601101526277632966_n.jpg';

const fallbackImages = [
  { src: img1, alt: 'Megher Aranye Camp Wild' },
  { src: img2, alt: 'Hill Camping' },
  { src: img3, alt: 'Nature View' },
  { src: img4, alt: 'Tents' },
  { src: img5, alt: 'Sunset on the Hill' },
  { src: img6, alt: 'Morning Fog' },
  { src: img7, alt: 'Campfire' },
  { src: img8, alt: 'Cloud Scape' },
];

const GallerySection = () => {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<number | null>(null);
  const [images, setImages] = useState<{ src: string; alt: string }[]>(fallbackImages);

  useEffect(() => {
    const fetchGallery = async () => {
      const { data } = await supabase
        .from('gallery_images')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });

      if (data && data.length > 0) {
        setImages(data.map(img => ({
          src: img.image_url,
          alt: t(img.title_en || '', img.title_bn || '') || 'Gallery Image',
        })));
      }
    };
    fetchGallery();
  }, []);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t('Photo Gallery', 'ফটো গ্যালারি')}
          </h2>
          <p className="text-muted-foreground text-lg">
            {t('Explore Megher Aranye Camp Wild in pictures', 'ছবিতে মেঘের অরণ্যে ক্যাম্প ওয়াইল্ড দেখুন')}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3"
        >
          {images.map((img, i) => (
            <motion.div
              key={i}
              variants={{ hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } }}
              className="break-inside-avoid cursor-pointer group"
              onClick={() => setSelected(i)}
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <button className="absolute top-6 right-6 text-white/80 hover:text-white" onClick={() => setSelected(null)} aria-label="Close">
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={images[selected].src}
              alt={images[selected].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
