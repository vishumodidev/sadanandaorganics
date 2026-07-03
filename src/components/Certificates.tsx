import { motion } from 'framer-motion';

interface CertLogo {
  id: number;
  name: string;
  code: string;
  desc: string;
}

export default function Certificates() {
  const certifications: CertLogo[] = [
    { id: 1, name: 'FSSAI Approved', code: 'Lic: 11221334000102', desc: 'Food Safety Standards Authority of India' },
    { id: 2, name: 'USDA Organic', code: 'NOP Certified', desc: 'United States Dept. of Agriculture Standards' },
    { id: 3, name: 'India Organic', code: 'NPOP India', desc: 'National Programme for Organic Production' },
    { id: 4, name: 'ISO 22000:2018', code: 'FSMS Certified', desc: 'Food Safety Management Systems Standard' },
    { id: 5, name: 'GMP Certified', code: 'HACCP Compliant', desc: 'Good Manufacturing Practices Audit Approved' },
    { id: 6, name: 'Export License', code: 'APEDA Approved', desc: 'Agricultural Products Export Authority' },
  ];

  // Double the list for infinite looping marquee
  const marqueeItems = [...certifications, ...certifications];

  return (
    <section
      id="certificates"
      className="py-16 bg-soft-beige dark:bg-neutral-900 transition-colors duration-500 overflow-hidden border-t border-b border-natural-brown/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10">
        <p className="text-[10px] uppercase font-bold tracking-[0.3em] text-organic-green dark:text-golden-honey text-center">
          TRUSTED & AUDITED ACROSS THE GLOBE
        </p>
      </div>

      {/* Infinite loop marquee container */}
      <div className="relative w-full flex items-center justify-start pointer-events-none">
        
        {/* Left & Right gradient blurs for modern Apple-like frame isolation */}
        <div className="absolute top-0 left-0 bottom-0 w-20 md:w-48 bg-gradient-to-r from-soft-beige via-soft-beige/50 to-transparent dark:from-neutral-900 dark:via-neutral-900/50 z-20" />
        <div className="absolute top-0 right-0 bottom-0 w-20 md:w-48 bg-gradient-to-l from-soft-beige via-soft-beige/50 to-transparent dark:from-neutral-900 dark:via-neutral-900/50 z-20" />

        {/* Marquee Inner Scroll Track */}
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            ease: 'linear',
            duration: 30,
            repeat: Infinity,
          }}
          className="flex space-x-8 pr-8"
        >
          {marqueeItems.map((cert, index) => (
            <div
              key={`${cert.id}-${index}`}
              className="flex-shrink-0 w-[240px] p-6 bg-warm-white dark:bg-neutral-800 rounded-2xl shadow-sm border border-natural-brown/5 flex flex-col items-center justify-center text-center space-y-2"
            >
              {/* Elegant Gold Stamp Circle */}
              <div className="w-12 h-12 rounded-full border border-golden-honey/40 flex items-center justify-center text-golden-honey text-[10px] uppercase font-bold font-body relative mb-2">
                <span className="relative z-10">★ OK ★</span>
                <div className="absolute inset-1 rounded-full border border-dashed border-golden-honey/20" />
              </div>
              
              <h3 className="text-sm font-bold text-natural-brown dark:text-warm-white tracking-wide uppercase">
                {cert.name}
              </h3>
              <p className="text-[10px] font-bold text-organic-green dark:text-golden-honey font-body">
                {cert.code}
              </p>
              <p className="text-[9px] text-natural-brown/50 dark:text-warm-white/40 leading-snug max-w-[200px] font-body">
                {cert.desc}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
