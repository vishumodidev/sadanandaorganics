import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function FounderStory() {
  const { ref: sectionRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  const milestones = [
    { year: '2001', title: 'The Genesis', desc: 'Started with 5 acres of certified organic sugarcane farmland in Karnataka.' },
    { year: '2008', title: 'Pure Open-Pan Boiling', desc: 'Completely eliminated sulphur processing, adopting ancestral clarifying agents.' },
    { year: '2015', title: 'Global Standards', desc: 'Obtained USDA Organic and India Organic certifications, certifying zero pesticide usage.' },
    { year: '2022', title: 'Cooperative Expansion', desc: 'Partnered with 200+ local farming families, guaranteeing fair-trade pricing.' },
  ];

  return (
    <section
      id="founder-story"
      ref={sectionRef}
      className="py-24 bg-warm-white dark:bg-neutral-950 transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Founder Biography */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 text-left space-y-6"
          >
            <div>
              <p className="text-xs uppercase font-bold tracking-[0.25em] text-organic-green dark:text-golden-honey mb-3">
                FOUNDER'S VISION
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-natural-brown dark:text-warm-white leading-tight">
                "Our Land is a Sacred Trust, Not a Chemical Depot."
              </h2>
              <div className="w-16 h-[2px] bg-golden-honey mt-6" />
            </div>

            {/* Quote block */}
            <div className="relative pl-8 border-l-4 border-organic-green py-2">
              <svg className="absolute top-0 left-2 w-8 h-8 text-organic-green/10 -translate-y-4 fill-current" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-base md:text-lg italic font-heading text-natural-brown/90 dark:text-warm-white/90 leading-relaxed">
                "When we started Sadanada Organics, my goal was simple: to feed my children food that hadn't been poisoned by synthetic acids. Today, that same standard of absolute purity protects thousands of families across India."
              </p>
              <p className="text-sm font-bold font-body text-organic-green dark:text-golden-honey mt-3 uppercase tracking-wider">
                — Sadananda Patil, Founder & Master Farmer
              </p>
            </div>

            <p className="text-sm text-natural-brown/75 dark:text-warm-white/70 leading-relaxed font-body font-light">
              Sadananda Patil spent over three decades practicing and studying traditional Vedic agriculture. By blending modern agricultural science with ancient organic techniques, he succeeded in harvesting sugarcane with exceptionally rich sucrose profiles, allowing natural processing without chemical bleaching or sulphur washes.
            </p>

            {/* Milestone timeline grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-natural-brown/10 dark:border-warm-white/10">
              {milestones.map((mil, idx) => (
                <div key={idx} className="space-y-1">
                  <span className="text-xl font-bold text-organic-green dark:text-golden-honey font-heading block">
                    {mil.year}
                  </span>
                  <h3 className="text-sm font-bold text-natural-brown dark:text-warm-white font-body uppercase tracking-wider">
                    {mil.title}
                  </h3>
                  <p className="text-xs text-natural-brown/65 dark:text-warm-white/60 leading-relaxed font-body font-light">
                    {mil.desc}
                  </p>
                </div>
              ))}
            </div>

          </motion.div>

          {/* Right Column: Founder Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-sm aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl z-10 border border-natural-brown/10">
              <img
                src="/images/founder.png"
                alt="Sadananda Patil in Sugarcane Farm"
                className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-natural-brown/50 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-6 left-6 text-left text-white">
                <p className="text-lg font-bold tracking-wide">Sadananda Patil</p>
                <p className="text-xs font-body text-white/80 font-light">Founder, Sadanada Organics</p>
              </div>
            </div>

            {/* Glowing amber backplane shadow */}
            <div className="absolute -inset-4 bg-golden-honey/5 dark:bg-golden-honey/1 rounded-[3rem] blur-2xl z-0 pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
