import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiAlertCircle, FiTrendingUp, FiMap, FiSun, FiSmile, FiShield } from 'react-icons/fi';

export default function WhyChooseUs() {
  const { ref: gridRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: <FiShield className="w-6 h-6 text-organic-green" />,
      title: '100% Chemical Free',
      desc: 'Absolutely zero chemical agents, sulphur, clarifying powders, or bleaching chemicals. Processed purely with natural plant-based clarifiers (like okra extract).',
    },
    {
      icon: <FiAlertCircle className="w-6 h-6 text-golden-honey" />,
      title: 'Traditional Process',
      desc: 'Boiled slowly in small batches over open fire pans, preserving all critical micronutrients, iron, potassium, and magnesium intact.',
    },
    {
      icon: <FiSun className="w-6 h-6 text-natural-brown" />,
      title: 'Farm Fresh Sugarcane',
      desc: 'Crushed within 6 hours of harvest. We only source single-estate organic cane, harvested at peak sucrose content for rich natural taste.',
    },
    {
      icon: <FiSmile className="w-6 h-6 text-organic-green" />,
      title: 'No Artificial Colors',
      desc: 'The rich golden-amber tone is entirely natural. We do not add molasses, chemical yellowing agents, or food colors.',
    },
    {
      icon: <FiTrendingUp className="w-6 h-6 text-golden-honey" />,
      title: 'Authentic Rich Taste',
      desc: 'A robust, earthy flavor with pleasant caramel notes that melt on the tongue, unlike dry sugar or chemically washed sweeteners.',
    },
    {
      icon: <FiMap className="w-6 h-6 text-natural-brown" />,
      title: 'Export Quality Standard',
      desc: 'Certified to meet stringent international standards. Rigorous lab tests ensure zero heavy metals, pesticides, or chemical residues.',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 70, damping: 15 },
    },
  };

  return (
    <section
      id="why-choose-us"
      className="py-24 bg-warm-white dark:bg-neutral-950 transition-colors duration-500 relative"
    >
      {/* Soft background decor blur */}
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-organic-green/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[350px] h-[350px] bg-golden-honey/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Editorial Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase font-bold tracking-[0.25em] text-organic-green dark:text-golden-honey mb-3">
            UNCOMPROMISING STANDARDS
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-natural-brown dark:text-warm-white">
            Why Our Jaggery is Extraordinary
          </h2>
          <div className="w-16 h-[2px] bg-golden-honey mx-auto mt-6" />
        </div>

        {/* Feature Cards Grid */}
        <motion.div
          ref={gridRef}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feat, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass dark:glass-dark p-8 md:p-10 rounded-[1.8rem] shadow-sm hover:shadow-xl transition-all duration-300 text-left flex flex-col justify-between group"
            >
              <div>
                {/* Icon block */}
                <div className="w-12 h-12 rounded-2xl bg-warm-white dark:bg-neutral-800 shadow-sm flex items-center justify-center mb-6 group-hover:bg-organic-green/10 dark:group-hover:bg-golden-honey/10 transition-colors duration-300">
                  {feat.icon}
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-natural-brown dark:text-warm-white mb-3 tracking-wide">
                  {feat.title}
                </h3>
                <p className="text-sm text-natural-brown/70 dark:text-warm-white/60 leading-relaxed font-body font-light">
                  {feat.desc}
                </p>
              </div>
              
              {/* Subtle underline hover micro-interaction */}
              <div className="w-8 h-[2px] bg-natural-brown/10 group-hover:bg-organic-green dark:group-hover:bg-golden-honey mt-6 transition-all duration-300 group-hover:w-full" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
