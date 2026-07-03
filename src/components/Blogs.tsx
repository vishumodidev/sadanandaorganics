import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiArrowRight, FiUser, FiCalendar } from 'react-icons/fi';

interface BlogPost {
  id: number;
  title: string;
  category: string;
  date: string;
  author: string;
  image: string;
  summary: string;
  readTime: string;
}

export default function Blogs() {
  const { ref: sectionRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  const posts: BlogPost[] = [
    {
      id: 1,
      title: 'The White Sugar Detox: Why Jaggery is the Natural Way Forward',
      category: 'Nutrition',
      date: 'June 28, 2026',
      author: 'Dr. Shruti Sen',
      image: '/images/hero_jaggery.png',
      summary: 'Explore the physiological impacts of refined white sugars and learn how unrefined jaggery powder provides stable energy without chemical insulin spikes.',
      readTime: '5 min read',
    },
    {
      id: 2,
      title: 'Exploring Ancient Sugarcane Boiling Practices in South India',
      category: 'Heritage',
      date: 'May 14, 2026',
      author: 'Sadananda Patil',
      image: '/images/farm_background.png',
      summary: 'A deep dive into open-pan sugar-boiling methods used for centuries in Karnataka villages, and how we preserve these thermal profiles today.',
      readTime: '8 min read',
    },
    {
      id: 3,
      title: 'Jaggery & Immunity: An Ayurvedic Guide to Seasonal Wellness',
      category: 'Ayurveda',
      date: 'April 02, 2026',
      author: 'Aditi Mukherji',
      image: '/images/founder.png',
      summary: 'Ancient Ayurvedic texts recommend consuming hot jaggery during seasonal transitions. Discover how it clears the lungs and improves cellular energy.',
      readTime: '6 min read',
    },
  ];

  return (
    <section
      id="blogs"
      ref={sectionRef}
      className="py-24 bg-warm-white dark:bg-neutral-950 transition-colors duration-500 relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase font-bold tracking-[0.25em] text-organic-green dark:text-golden-honey mb-3">
            ORGANIC KNOWLEDGE
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-natural-brown dark:text-warm-white">
            Journal & Insights
          </h2>
          <div className="w-16 h-[2px] bg-golden-honey mx-auto mt-6" />
        </div>

        {/* Blogs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className="glass dark:glass-dark rounded-[2.2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 text-left flex flex-col justify-between h-full border border-natural-brown/10 dark:border-warm-white/5 group"
            >
              
              <div>
                {/* Image Showcase */}
                <div className="relative aspect-[16/10] bg-soft-beige dark:bg-neutral-900 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-natural-brown/10 to-transparent" />
                  
                  {/* Category Badge */}
                  <span className="absolute top-4 left-4 px-3 py-1 bg-organic-green text-warm-white text-[9px] uppercase font-bold tracking-widest rounded-full">
                    {post.category}
                  </span>
                </div>

                {/* Content Block */}
                <div className="p-6 md:p-8 space-y-4">
                  {/* Metadata */}
                  <div className="flex items-center space-x-4 text-[10px] text-natural-brown/50 dark:text-warm-white/40 font-body">
                    <span className="flex items-center space-x-1">
                      <FiCalendar className="w-3.5 h-3.5" />
                      <span>{post.date}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <FiUser className="w-3.5 h-3.5" />
                      <span>By {post.author}</span>
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-natural-brown dark:text-warm-white leading-snug group-hover:text-organic-green dark:group-hover:text-golden-honey transition-colors duration-300">
                    {post.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs text-natural-brown/70 dark:text-warm-white/60 leading-relaxed font-body font-light line-clamp-3">
                    {post.summary}
                  </p>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 md:p-8 pt-0 border-t border-natural-brown/5 dark:border-warm-white/5 flex items-center justify-between mt-auto">
                <span className="text-[10px] uppercase font-semibold text-natural-brown/50 dark:text-warm-white/40 tracking-wider">
                  {post.readTime}
                </span>
                <button
                  className="flex items-center space-x-2 text-xs font-semibold text-natural-brown dark:text-warm-white hover:text-organic-green dark:hover:text-golden-honey transition-colors duration-300 group/btn"
                  aria-label={`Read post: ${post.title}`}
                >
                  <span>Read More</span>
                  <FiArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>
              </div>

            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
