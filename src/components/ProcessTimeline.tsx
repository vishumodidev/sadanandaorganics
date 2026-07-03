import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { FiHome, FiScissors, FiFilter, FiTrendingUp, FiWind, FiBox, FiTruck } from 'react-icons/fi';

interface TimelineStepProps {
  step: {
    icon: React.ReactNode;
    title: string;
    desc: string;
  };
  index: number;
}

function TimelineStep({ step, index }: TimelineStepProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.25,
  });

  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative flex flex-col md:flex-row items-center justify-between mb-16 last:mb-0 w-full ${
        isEven ? 'md:flex-row-reverse' : ''
      }`}
    >
      {/* Spacer or Card */}
      <div className="w-full md:w-[45%] flex justify-center md:justify-start">
        <motion.div
          initial={{ opacity: 0, x: isEven ? 50 : -50, y: 20 }}
          animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
          transition={{ type: 'spring', stiffness: 60, damping: 15 }}
          className="glass dark:glass-dark p-6 md:p-8 rounded-[1.8rem] shadow-sm hover:shadow-lg w-full max-w-lg text-left"
        >
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-10 h-10 rounded-full bg-organic-green/10 flex items-center justify-center text-organic-green">
              <span className="text-xs font-bold font-body">{index + 1}</span>
            </div>
            <h3 className="text-xl font-bold text-natural-brown dark:text-warm-white tracking-wide">
              {step.title}
            </h3>
          </div>
          <p className="text-sm text-natural-brown/70 dark:text-warm-white/60 leading-relaxed font-body font-light">
            {step.desc}
          </p>
        </motion.div>
      </div>

      {/* Timeline Circle */}
      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-warm-white dark:bg-neutral-800 border-4 border-organic-green z-20 flex items-center justify-center text-organic-green shadow-md my-4 md:my-0">
        <div className="w-2.5 h-2.5 rounded-full bg-organic-green animate-pulse" />
      </div>

      {/* Icon Bubble (Desktop Only) */}
      <div className="hidden md:flex w-[45%] items-center justify-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-14 h-14 rounded-2xl bg-soft-beige dark:bg-neutral-850 shadow-inner flex items-center justify-center text-natural-brown dark:text-golden-honey text-xl"
        >
          {step.icon}
        </motion.div>
      </div>
    </div>
  );
}

export default function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll inside the component container to animate the timeline line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const steps = [
    {
      icon: <FiHome />,
      title: 'Our Farms',
      desc: 'Our cane is cultivated in mineral-rich river basins under organic conditions. We practice crop rotation, composting, and strictly avoid chemical fertilizers.',
    },
    {
      icon: <FiScissors />,
      title: 'Sugarcane Harvest',
      desc: 'Cane is selectively hand-harvested at peak sugar concentration. Selecting only mature stalks guarantees high purity without raw chemical additives.',
    },
    {
      icon: <FiFilter />,
      title: 'Juice Extraction',
      desc: 'Harvested stalks are double-washed and crushed within 6 hours. The green sugarcane juice is filtered thrice using muslin screens to remove botanical pulp.',
    },
    {
      icon: <FiTrendingUp />,
      title: 'Natural Boiling',
      desc: 'The pure juice is slow-boiled in wide iron pans. We clarify the boiling juice using wild okra extract (Bhendi juice), floating all impurities naturally to the top.',
    },
    {
      icon: <FiWind />,
      title: 'Cooling & Crystallization',
      desc: 'The concentrated hot golden syrup is transferred to shallow cooling trays and continuously stirred to allow natural, mineral-rich crystallization.',
    },
    {
      icon: <FiBox />,
      title: 'Hygienic Packing',
      desc: 'Jaggery powder, cubes, and syrups are packed in food-grade, eco-friendly luxury packaging that locks in freshness, aroma, and nutrients without preservatives.',
    },
    {
      icon: <FiTruck />,
      title: 'Safe Delivery',
      desc: 'Shipped through our zero-waste supply chain, ensuring pure, unadulterated jaggery arrives directly at your family table in pristine condition.',
    },
  ];

  return (
    <section
      id="process"
      ref={containerRef}
      className="py-24 bg-soft-beige dark:bg-neutral-900 transition-colors duration-500 relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="text-xs uppercase font-bold tracking-[0.25em] text-organic-green dark:text-golden-honey mb-3">
            TRADITIONAL CRAFTSMANSHIP
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-natural-brown dark:text-warm-white">
            How We Manufacture Purity
          </h2>
          <div className="w-16 h-[2px] bg-golden-honey mx-auto mt-6" />
        </div>

        {/* Timeline Grid Container */}
        <div className="relative max-w-5xl mx-auto pl-12 md:pl-0">
          
          {/* Background Static Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 -translate-x-1/2 w-1 bg-natural-brown/10 dark:bg-warm-white/10 z-0 rounded-full" />
          
          {/* Animated Scroll Line */}
          <motion.div
            style={{ scaleY, originY: 0 }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 -translate-x-1/2 w-1 bg-organic-green dark:bg-golden-honey z-10 rounded-full"
          />

          {/* Steps */}
          <div className="relative z-20">
            {steps.map((step, index) => (
              <TimelineStep key={index} step={step} index={index} />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
