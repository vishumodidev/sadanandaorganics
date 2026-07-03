import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiActivity, FiDroplet, FiZap, FiTarget, FiSunrise, FiShuffle } from 'react-icons/fi';

export default function Benefits() {
  const { ref: sectionRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  const leftBenefits = [
    {
      icon: <FiActivity className="w-5 h-5 text-organic-green" />,
      title: 'Boosts Immunity',
      desc: 'Packed with zinc, selenium, and powerful antioxidants that help fortify the body\'s natural defense system.',
    },
    {
      icon: <FiDroplet className="w-5 h-5 text-golden-honey" />,
      title: 'Rich in Iron',
      desc: 'An excellent natural source of bio-available iron, assisting in blood purification and combating anemia.',
    },
    {
      icon: <FiZap className="w-5 h-5 text-natural-brown" />,
      title: 'Sustained Energy',
      desc: 'Consists of complex carbohydrates that digest slowly, preventing sudden blood sugar spikes while providing lasting energy.',
    },
  ];

  const rightBenefits = [
    {
      icon: <FiTarget className="w-5 h-5 text-organic-green" />,
      title: 'Aids Digestion',
      desc: 'Activates digestive enzymes in the stomach, promoting smooth digestion and preventing acidity or bloating.',
    },
    {
      icon: <FiSunrise className="w-5 h-5 text-golden-honey" />,
      title: 'Detoxifies the Body',
      desc: 'Acts as a natural cleanser, helping flush out toxins from the respiratory tract, lungs, stomach, and liver.',
    },
    {
      icon: <FiShuffle className="w-5 h-5 text-natural-brown" />,
      title: 'Healthy Sugar Alternative',
      desc: 'A 100% natural, unrefined sweetener loaded with minerals, replacing chemical-bleached white sugars.',
    },
  ];

  return (
    <section
      id="benefits"
      ref={sectionRef}
      className="py-24 bg-soft-beige dark:bg-neutral-900 transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="text-xs uppercase font-bold tracking-[0.25em] text-organic-green dark:text-golden-honey mb-3">
            HEALTH & NUTRITION
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-natural-brown dark:text-warm-white">
            Why Switch to Organic Jaggery?
          </h2>
          <div className="w-16 h-[2px] bg-golden-honey mx-auto mt-6" />
        </div>

        {/* Benefits Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: 3 Benefits */}
          <div className="lg:col-span-4 space-y-12">
            {leftBenefits.map((ben, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left space-y-4 md:space-y-0 md:space-x-6 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-warm-white dark:bg-neutral-800 shadow-sm flex items-center justify-center flex-shrink-0 group-hover:bg-organic-green/10 transition-colors duration-300">
                  {ben.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-natural-brown dark:text-warm-white mb-2 tracking-wide">
                    {ben.title}
                  </h3>
                  <p className="text-sm text-natural-brown/70 dark:text-warm-white/60 leading-relaxed font-body font-light">
                    {ben.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Center Column: Product Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, type: 'spring', damping: 20 }}
            className="lg:col-span-4 flex justify-center relative py-12 lg:py-0"
          >
            <div className="relative z-10 w-72 h-72 aspect-square">
              <img
                src="/images/hero_jaggery.png"
                alt="Organic nutrients illustration"
                className="w-full h-full object-contain animate-float"
              />
              <div className="absolute inset-8 bg-golden-honey/15 rounded-full blur-[50px] z-0 pointer-events-none" />
            </div>
            
            {/* Spinning background badge */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-5 dark:opacity-10"
            >
              <div className="w-96 h-96 border-4 border-dashed border-natural-brown rounded-full" />
            </motion.div>
          </motion.div>

          {/* Right Column: 3 Benefits */}
          <div className="lg:col-span-4 space-y-12">
            {rightBenefits.map((ben, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left space-y-4 md:space-y-0 md:space-x-6 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-warm-white dark:bg-neutral-800 shadow-sm flex items-center justify-center flex-shrink-0 group-hover:bg-golden-honey/10 transition-colors duration-300">
                  {ben.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-natural-brown dark:text-warm-white mb-2 tracking-wide">
                    {ben.title}
                  </h3>
                  <p className="text-sm text-natural-brown/70 dark:text-warm-white/60 leading-relaxed font-body font-light">
                    {ben.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
