import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMaximize2, FiX, FiInfo } from 'react-icons/fi';

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
  desc: string;
}

export default function FarmsGallery() {
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: 'Vedic Sugarcane Cultivation',
      category: 'Drone Shot',
      image: '/images/farm_background.png',
      desc: 'Our expansive, 100% chemical-free sugarcane plantation situated in the clean, mineral-rich river basin of Karnataka, captured at sunrise.',
    },
    {
      id: 2,
      title: 'Our Pioneer Farmer',
      category: 'Farmland',
      image: '/images/founder.png',
      desc: 'Sadananda Patil examining sugarcane quality before crushing. We test juice sucrose concentration to decide the exact harvest date.',
    },
    {
      id: 3,
      title: 'Traditional Open-Pan Clarification',
      category: 'Processing',
      image: '/images/farm_background.png',
      desc: 'Boiled slowly in open pans using bagasse (cane residue) as fuel. We skim off botanical impurities using plant-derived mucilage.',
    },
    {
      id: 4,
      title: 'Premium Packaging Station',
      category: 'Packaging',
      image: '/images/hero_jaggery.png',
      desc: 'Each batch is cooled in shallow trays, powdered, and packaged in hygienic eco-friendly containers, preserving organic minerals.',
    },
  ];

  return (
    <section
      id="farms"
      className="py-24 bg-soft-beige dark:bg-neutral-900 transition-colors duration-500 relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase font-bold tracking-[0.25em] text-organic-green dark:text-golden-honey mb-3">
            IMMERSIVE EXPERIENCE
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-natural-brown dark:text-warm-white">
            Glimpses of Our Farmlands
          </h2>
          <div className="w-16 h-[2px] bg-golden-honey mx-auto mt-6" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {galleryItems.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -6 }}
              onClick={() => setActivePhoto(item)}
              className="group cursor-pointer relative overflow-hidden rounded-[2.2rem] shadow-md hover:shadow-xl bg-warm-white dark:bg-neutral-800 transition-all duration-300 aspect-[4/3] border border-natural-brown/10 dark:border-warm-white/5"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
              />
              
              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300 pointer-events-none" />

              {/* Maximize Icon */}
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-350 shadow">
                <FiMaximize2 className="w-4 h-4" />
              </div>

              {/* Details Bottom Bar */}
              <div className="absolute bottom-0 left-0 w-full p-8 text-left text-white z-10 flex flex-col justify-end">
                <span className="text-[9px] uppercase font-bold tracking-widest text-golden-honey mb-2 block">
                  {item.category}
                </span>
                <h3 className="text-xl font-bold font-heading mb-1 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-white/80 font-body font-light opacity-0 group-hover:opacity-100 line-clamp-2 transition-opacity duration-400">
                  {item.desc}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {activePhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePhoto(null)}
              className="fixed inset-0 bg-neutral-950/90 backdrop-blur-sm"
            />

            {/* Content Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative w-full max-w-4xl bg-warm-white dark:bg-neutral-900 rounded-[2.5rem] overflow-hidden shadow-2xl z-10 grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
            >
              
              {/* Close Button */}
              <button
                onClick={() => setActivePhoto(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white dark:bg-neutral-800 border border-neutral-brown/10 dark:border-warm-white/10 flex items-center justify-center text-neutral-brown dark:text-warm-white hover:bg-neutral-brown hover:text-white dark:hover:bg-golden-honey dark:hover:text-neutral-950 transition-all duration-300 z-30"
              >
                <FiX className="w-5 h-5" />
              </button>

              {/* Photo Pane */}
              <div className="md:col-span-7 bg-black flex items-center justify-center aspect-[4/3] md:aspect-auto md:h-full">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Description Pane */}
              <div className="md:col-span-5 p-8 md:p-10 flex flex-col justify-between text-left">
                <div className="space-y-4">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-organic-green dark:text-golden-honey">
                    {activePhoto.category}
                  </span>
                  <h3 className="text-2xl font-bold text-natural-brown dark:text-warm-white tracking-tight leading-tight">
                    {activePhoto.title}
                  </h3>
                  <div className="w-12 h-[2px] bg-golden-honey" />
                  <p className="text-sm text-natural-brown/80 dark:text-warm-white/70 leading-relaxed font-body font-light">
                    {activePhoto.desc}
                  </p>
                </div>

                <div className="flex items-center space-x-2 text-[10px] text-natural-brown/50 dark:text-warm-white/40 pt-6 mt-6 border-t border-natural-brown/10 dark:border-warm-white/10 font-body">
                  <FiInfo className="w-3.5 h-3.5" />
                  <span>Sadanada Farmhouse, Mandya District, India</span>
                </div>
              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
