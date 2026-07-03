import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { FiHeart, FiEye, FiAward } from 'react-icons/fi';

// @ts-ignore
const CountUpComponent = (CountUp as any).default || CountUp;

export default function About() {
  const { ref: sectionRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  const items = [
    {
      icon: <FiHeart className="w-5 h-5 text-organic-green" />,
      title: 'Our Mission',
      desc: 'To revive India\'s ancient sugar-making traditions, offering purely natural and chemical-free jaggery while keeping soil health and farmers\' well-being at the heart of our operations.',
    },
    {
      icon: <FiEye className="w-5 h-5 text-golden-honey" />,
      title: 'Our Vision',
      desc: 'To establish Sadanada Organics as the benchmark for premium organic food products globally, nurturing households with clean, traditional food choices.',
    },
    {
      icon: <FiAward className="w-5 h-5 text-natural-brown" />,
      title: 'Quality Promise',
      desc: 'No sulphur, no bleaching agents, no synthetic coloring, and zero chemical clarification. Every gram is audited from cane harvest to final packaging.',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 bg-soft-beige dark:bg-neutral-900 transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Curved Elegant Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            <div className="relative z-10 w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
              <img
                src="/images/farm_background.png"
                alt="Organic Farmland"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-natural-brown/40 to-transparent pointer-events-none" />
            </div>

            {/* Overlapping small decorative detail */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 rounded-[2rem] border-8 border-soft-beige dark:border-neutral-900 overflow-hidden shadow-xl hidden sm:block">
              <img
                src="/images/founder.png"
                alt="Farmer detail"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Glowing amber backplane shadow */}
            <div className="absolute -inset-4 bg-golden-honey/5 dark:bg-golden-honey/1 rounded-[2.5rem] blur-2xl z-0 pointer-events-none" />
          </motion.div>

          {/* Right Column: Editorial Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="lg:col-span-7 flex flex-col space-y-8 text-left"
          >
            <div>
              <p className="text-xs uppercase font-bold tracking-[0.25em] text-organic-green dark:text-golden-honey mb-3">
                WHO WE ARE
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-natural-brown dark:text-warm-white leading-tight">
                Crafting Purity Since 2001
              </h2>
              <p className="text-base text-natural-brown/75 dark:text-warm-white/70 leading-relaxed font-body mt-4 font-light">
                Deeply rooted in Karnataka's fertile sugarcane lands, Sadanada Organics began as a humble family initiative to combat chemical-heavy food processing. We believe jaggery is not just a sweetener but a powerhouse of ancient nutrients, minerals, and positive energy.
              </p>
            </div>

            {/* Value Pillars List */}
            <div className="space-y-6">
              {items.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-4 p-4 rounded-2xl hover:bg-warm-white/40 dark:hover:bg-neutral-800/40 transition-all duration-300">
                  <div className="p-3 bg-warm-white dark:bg-neutral-800 rounded-xl shadow-sm flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-bold text-natural-brown dark:text-warm-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-natural-brown/70 dark:text-warm-white/60 leading-relaxed font-body font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats Dashboard */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-natural-brown/10 dark:border-warm-white/10">
              <div className="text-left">
                <span className="text-2xl md:text-3xl font-bold text-organic-green dark:text-golden-honey font-heading block">
                  {inView && <CountUpComponent start={0} end={25} duration={3.5} suffix="+" />}
                </span>
                <span className="text-[10px] tracking-wider uppercase font-semibold text-natural-brown/60 dark:text-warm-white/50 font-body">
                  Years of Heritage
                </span>
              </div>
              <div className="text-left">
                <span className="text-2xl md:text-3xl font-bold text-organic-green dark:text-golden-honey font-heading block">
                  {inView && <CountUpComponent start={0} end={5000} duration={3} suffix="+" separator="," />}
                </span>
                <span className="text-[10px] tracking-wider uppercase font-semibold text-natural-brown/60 dark:text-warm-white/50 font-body">
                  Happy Families
                </span>
              </div>
              <div className="text-left">
                <span className="text-2xl md:text-3xl font-bold text-organic-green dark:text-golden-honey font-heading block">
                  {inView && <CountUpComponent start={0} end={100} duration={2.5} suffix="%" />}
                </span>
                <span className="text-[10px] tracking-wider uppercase font-semibold text-natural-brown/60 dark:text-warm-white/50 font-body">
                  Traceable Origin
                </span>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
