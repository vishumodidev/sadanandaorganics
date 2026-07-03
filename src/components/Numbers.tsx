import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';

// @ts-ignore
const CountUpComponent = (CountUp as any).default || CountUp;

export default function Numbers() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  const stats = [
    { value: 25, suffix: '+', label: 'Years of Purity' },
    { value: 5000, suffix: '+', label: 'Healthy Households', separator: ',' },
    { value: 150, suffix: '+', label: 'Premium Retailers' },
    { value: 12, suffix: '', label: 'Indian States Served' },
  ];

  return (
    <section
      ref={ref}
      className="py-16 bg-natural-brown dark:bg-neutral-900 text-warm-white transition-colors duration-500 relative overflow-hidden"
    >
      {/* Decorative background blurring */}
      <div className="absolute top-0 left-[-20%] w-[500px] h-[300px] bg-golden-honey/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-[-20%] w-[500px] h-[300px] bg-organic-green/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col space-y-2">
              <span className="text-4xl md:text-5xl font-bold font-heading text-golden-honey">
                {inView && (
                  <CountUpComponent
                    start={0}
                    end={stat.value}
                    duration={3}
                    suffix={stat.suffix}
                    separator={stat.separator || ''}
                  />
                )}
              </span>
              <span className="text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold text-warm-white/80 font-body">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
