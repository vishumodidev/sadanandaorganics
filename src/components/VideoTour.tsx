import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlay, FiX } from 'react-icons/fi';

export default function VideoTour() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section
      id="video-tour"
      className="relative py-32 bg-natural-brown/5 dark:bg-neutral-950 transition-colors duration-500 overflow-hidden flex items-center justify-center min-h-[450px]"
    >
      {/* Background Cinematic Cover */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/farm_background.png"
          alt="Cinematic Sugarcane Fields"
          className="w-full h-full object-cover scale-103 opacity-75 dark:opacity-40"
        />
        <div className="absolute inset-0 bg-natural-brown/40 dark:bg-neutral-950/80 mix-blend-multiply" />
      </div>

      {/* Center content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white space-y-6">
        <p className="text-xs uppercase font-bold tracking-[0.3em] text-golden-honey">
          EXPERIENCE THE HERITAGE
        </p>
        <h2 className="text-3xl md:text-5xl font-bold font-heading text-warm-white tracking-tight">
          Watch Our Traditional Production Tour
        </h2>
        <p className="text-sm font-body font-light text-white/80 max-w-xl mx-auto leading-relaxed">
          Step inside our clean manufacturing farms. See how we harvest organic sugarcane and steam-boil it slowly without chemicals, using age-old ancestral techniques.
        </p>

        {/* Pulsing Play Trigger */}
        <div className="pt-6 flex justify-center">
          <button
            onClick={() => setIsPlaying(true)}
            className="relative w-20 h-20 rounded-full bg-warm-white dark:bg-golden-honey text-natural-brown dark:text-neutral-950 flex items-center justify-center shadow-2xl hover:scale-108 transition-all duration-300 group cursor-pointer"
            aria-label="Play Tour Video"
          >
            {/* Pulsing outer rings */}
            <div className="absolute -inset-4 rounded-full border border-warm-white/30 dark:border-golden-honey/30 animate-pulse-ring pointer-events-none" />
            <div className="absolute -inset-8 rounded-full border border-warm-white/10 dark:border-golden-honey/10 animate-pulse-ring [animation-delay:0.5s] pointer-events-none" />
            
            <FiPlay className="w-8 h-8 fill-current ml-1 group-hover:scale-110 transition-transform duration-300" />
          </button>
        </div>
      </div>

      {/* Video Modal Lightbox */}
      <AnimatePresence>
        {isPlaying && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPlaying(false)}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm"
            />

            {/* Video Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative w-full max-w-4xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl z-10 border border-white/10"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsPlaying(false)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/10 hover:bg-white hover:text-black transition-all duration-300 z-35 flex items-center justify-center"
              >
                <FiX className="w-5 h-5" />
              </button>

              {/* YouTube IFrame Embed */}
              <iframe
                title="Sadanada Organic Factory Tour"
                src="https://www.youtube.com/embed/g2_z5NnC89E?autoplay=1&rel=0"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />

            </motion.div>

          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
