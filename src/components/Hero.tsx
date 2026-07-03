import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowRight, FiPlay, FiAward, FiShield } from 'react-icons/fi';
import { useRef } from 'react';

interface HeroProps {
  onWatchVideoClick?: () => void;
}

export default function Hero({ onWatchVideoClick }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Parallax transform for background sugarcane field
  const backgroundY = useTransform(scrollY, [0, 800], [0, 150]);
  const textY = useTransform(scrollY, [0, 800], [0, -50]);

  // Framer Motion Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 80, damping: 20 },
    },
  };

  const badgeVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 4,
        ease: 'easeInOut' as const,
        repeat: Infinity,
      },
    },
  };

  const leavesVariants = (delay: number) => ({
    animate: {
      y: [0, 15, 0],
      x: [0, 8, 0],
      rotate: [0, 10, 0],
      transition: {
        duration: 6,
        ease: 'easeInOut' as const,
        repeat: Infinity,
        delay: delay,
      },
    },
  });

  const stats = [
    { value: '5000+', label: 'Happy Families' },
    { value: '25+', label: 'Years Experience' },
    { value: '100%', label: 'Chemical Free' },
    { value: '50+', label: 'Organic Products' },
  ];

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-16 overflow-hidden bg-warm-white dark:bg-neutral-950 transition-colors duration-500"
    >
      {/* Background Image Container with Parallax */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0 pointer-events-none opacity-20 dark:opacity-10"
      >
        <img
          src="/images/farm_background.png"
          alt="Sugarcane Farm Background"
          className="w-full h-full object-cover scale-105"
        />
        {/* Soft radial overlay for luxury editorial look */}
        <div className="absolute inset-0 bg-gradient-to-tr from-warm-white via-transparent to-warm-white dark:from-neutral-950 dark:to-neutral-950" />
      </motion.div>

      {/* Floating Elements (Leaves & Particles) */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {/* Left Leaf */}
        <motion.div
          variants={leavesVariants(0)}
          animate="animate"
          className="absolute top-[20%] left-[5%] text-organic-green/25 dark:text-organic-green/15 text-5xl"
        >
          🍃
        </motion.div>
        {/* Right Leaf */}
        <motion.div
          variants={leavesVariants(2)}
          animate="animate"
          className="absolute top-[45%] right-[8%] text-organic-green/20 dark:text-organic-green/10 text-4xl"
        >
          🌿
        </motion.div>
        {/* Bottom Floating Particle */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[25%] left-[15%] w-3 h-3 bg-golden-honey/20 dark:bg-golden-honey/10 rounded-full blur-[1px]"
        />
      </div>

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex-grow grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-20 my-auto">
        {/* Left Column: Text Content */}
        <motion.div
          style={{ y: textY }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start text-left space-y-6 max-w-2xl"
        >
          {/* Small Organic Badge */}
          <motion.div
            variants={itemVariants}
            className="flex items-center space-x-2 px-4 py-1.5 bg-organic-green/10 dark:bg-organic-green/25 border border-organic-green/25 rounded-full"
          >
            <FiShield className="text-organic-green dark:text-warm-white w-4 h-4" />
            <span className="text-xs font-semibold tracking-widest text-organic-green dark:text-warm-white font-body uppercase">
              100% Chemical & Sulphur Free
            </span>
          </motion.div>

          {/* Large Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[70px] leading-[1.08] font-bold tracking-tight text-natural-brown dark:text-warm-white"
          >
            Pure Organic Jaggery{' '}
            <span className="text-organic-green dark:text-golden-honey italic font-normal">
              Straight
            </span>{' '}
            From Our Farms
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-natural-brown/80 dark:text-warm-white/80 leading-relaxed font-body max-w-xl font-light"
          >
            Naturally processed jaggery prepared using ancient, traditional methods. Sourced from organic, mineral-rich sugarcane crops without chemicals, synthetic colors, or preservatives.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 pt-4"
          >
            <a
              href="#products"
              className="flex items-center space-x-2 px-8 py-4 bg-natural-brown hover:bg-organic-green dark:bg-golden-honey dark:hover:bg-organic-green text-warm-white hover:text-white dark:text-neutral-950 dark:hover:text-white font-body text-sm font-semibold tracking-wider rounded-full transition-all duration-300 shadow-lg hover:-translate-y-[2px] group"
            >
              <span>Explore Products</span>
              <FiArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <button
              onClick={onWatchVideoClick}
              className="flex items-center space-x-2 px-8 py-4 border border-natural-brown/25 hover:border-organic-green text-natural-brown hover:text-organic-green dark:border-warm-white/20 dark:hover:border-golden-honey dark:text-warm-white dark:hover:text-golden-honey font-body text-sm font-semibold tracking-wider rounded-full transition-all duration-300 hover:-translate-y-[2px]"
            >
              <FiPlay className="w-4 h-4 fill-current" />
              <span>Watch Process</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Right Column: Floating Product Imagery */}
        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[350px] md:min-h-[450px]">
          {/* Main Product Image Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="relative z-10 w-[280px] sm:w-[350px] md:w-[400px] aspect-square"
          >
            {/* Soft background glowing blur */}
            <div className="absolute inset-0 bg-golden-honey/15 rounded-full blur-[80px] z-0 pointer-events-none" />
            
            {/* Product Image */}
            <img
              src="/images/hero_jaggery.png"
              alt="Premium Jaggery Box"
              className="w-full h-full object-contain relative z-10 animate-float"
            />
          </motion.div>

          {/* Floating Badges */}
          <motion.div
            variants={badgeVariants}
            animate="animate"
            className="absolute top-[10%] right-[5%] sm:right-[10%] z-20 glass dark:glass-dark px-4 py-3 rounded-2xl shadow-xl flex items-center space-x-3"
          >
            <div className="w-10 h-10 rounded-full bg-organic-green/10 flex items-center justify-center text-organic-green">
              <FiAward className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase font-bold tracking-widest text-organic-green">Certified</p>
              <p className="text-xs font-semibold text-natural-brown dark:text-warm-white">USDA Organic</p>
            </div>
          </motion.div>

          <motion.div
            variants={badgeVariants}
            animate={{
              y: [0, 8, 0],
              transition: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' as const },
            }}
            className="absolute bottom-[15%] left-[5%] z-20 glass dark:glass-dark px-4 py-3 rounded-2xl shadow-xl flex items-center space-x-3"
          >
            <div className="w-10 h-10 rounded-full bg-golden-honey/10 flex items-center justify-center text-golden-honey">
              🍯
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase font-bold tracking-widest text-golden-honey">Traditional</p>
              <p className="text-xs font-semibold text-natural-brown dark:text-warm-white">Sulphur-Free</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Band & Divider */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full mt-8 lg:mt-16">
        <hr className="border-natural-brown/10 dark:border-warm-white/10 mb-8" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1, duration: 0.6 }}
              className="flex flex-col space-y-1"
            >
              <span className="text-3xl md:text-4xl font-bold font-heading text-natural-brown dark:text-golden-honey">
                {stat.value}
              </span>
              <span className="text-xs tracking-wider uppercase font-semibold text-natural-brown/65 dark:text-warm-white/60 font-body">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Wave bottom divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10 pointer-events-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[30px] md:h-[60px] fill-current text-soft-beige dark:text-neutral-900"
        >
          <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"></path>
        </svg>
      </div>
    </section>
  );
}
