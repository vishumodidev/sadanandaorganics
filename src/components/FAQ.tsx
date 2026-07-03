import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiMinus } from 'react-icons/fi';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export default function FAQ() {
  const [activeId, setActiveId] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      id: 1,
      question: 'Does your jaggery contain any added white sugar, preservatives, or chemical coloring?',
      answer: 'Absolutely not. Sadanada Jaggery is 100% pure sugarcane extract. We never add white sugar, corn syrup, molasses, or artificial preservatives. Our coloring is entirely natural and depends solely on the sugarcane variety and boiling heat; we never use chemical yellowing agents or sulphur bleaching washes.',
    },
    {
      id: 2,
      question: 'Why does the color of organic jaggery vary between batches?',
      answer: 'Color variation is a hallmark of truly organic, chemical-free processing. Factors such as the soil chemistry, harvesting season (winter vs. spring), and the sucrose profiles of different sugarcane varieties impact the natural caramelization color. Without chemical bleaches (like sodium hydrosulphite), batch-to-batch variation is completely natural and indicates authentic purity.',
    },
    {
      id: 3,
      question: 'What is Joni Bella (Liquid Jaggery) and how is it used?',
      answer: 'Joni Bella is our signature liquid jaggery, traditional to rural Karnataka. It is extracted at the exact intermediate boiling point when the syrup thickens but before it solidifies. It has a beautiful rich caramel flavor. Use it exactly like raw honey or maple syrup: drizzle it over dosas, pancakes, or toast, or stir it into curd, milk, and milkshakes.',
    },
    {
      id: 4,
      question: 'How should I store organic jaggery to prevent it from spoiling?',
      answer: 'Because our jaggery contains no chemical hardening agents or artificial drying chemicals, it naturally absorbs atmospheric moisture. Store jaggery powder and cubes in an airtight glass or ceramic container in a cool, dry place. Avoid using wet spoons. For Joni Bella (liquid jaggery), we recommend refrigeration after opening to maintain its thick viscosity and premium taste.',
    },
    {
      id: 5,
      question: 'Is your jaggery laboratory-tested and certified organic?',
      answer: 'Yes, every harvest batch undergoes testing in independent accredited labs. We test for chemical pesticides, heavy metals, and sulphur residue. We hold active organic certifications from USDA Organic, India Organic (NPOP), and are fully licensed under FSSAI and GMP guidelines for domestic sales and international export.',
    },
  ];

  const toggleFAQ = (id: number) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section
      id="faq"
      className="py-24 bg-soft-beige dark:bg-neutral-900 transition-colors duration-500 relative"
    >
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase font-bold tracking-[0.25em] text-organic-green dark:text-golden-honey mb-3">
            QUESTIONS & ANSWERS
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-natural-brown dark:text-warm-white">
            Frequently Asked Queries
          </h2>
          <div className="w-16 h-[2px] bg-golden-honey mx-auto mt-6" />
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = activeId === faq.id;
            return (
              <div
                key={faq.id}
                className="glass dark:glass-dark rounded-2xl overflow-hidden border border-natural-brown/10 dark:border-warm-white/5 transition-all duration-300"
              >
                
                {/* Trigger Row */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none transition-colors duration-300 hover:bg-natural-brown/5 dark:hover:bg-warm-white/5"
                  aria-expanded={isOpen}
                >
                  <span className="text-base md:text-lg font-bold text-natural-brown dark:text-warm-white tracking-wide pr-6">
                    {faq.question}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-warm-white dark:bg-neutral-850 shadow-sm border border-natural-brown/5 flex items-center justify-center text-natural-brown dark:text-warm-white flex-shrink-0">
                    {isOpen ? <FiMinus className="w-4 h-4" /> : <FiPlus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Answer Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-natural-brown/5 text-sm text-natural-brown/80 dark:text-warm-white/70 leading-relaxed font-body font-light">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
