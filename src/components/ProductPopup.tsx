import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCheck, FiShoppingBag, FiStar } from 'react-icons/fi';
import { useState } from 'react';

export interface ProductType {
  id: string;
  name: string;
  category: string;
  price: string;
  weight: string;
  rating: number;
  image: string;
  shortDesc: string;
  longDesc: string;
  benefits: string[];
  uses: string[];
  nutrition: { label: string; value: string }[];
  storage: string;
  reviews: { author: string; rating: number; comment: string; date: string }[];
}

interface ProductPopupProps {
  product: ProductType | null;
  onClose: () => void;
  onAddToCart: (p: ProductType) => void;
}

export default function ProductPopup({ product, onClose, onAddToCart }: ProductPopupProps) {
  const [activeTab, setActiveTab] = useState<'benefits' | 'nutrition' | 'uses' | 'reviews'>('benefits');
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAddToCart = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8 overflow-y-auto">
        
        {/* Glass backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-neutral-900/60 backdrop-blur-md"
        />

        {/* Modal content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 250 }}
          className="relative w-full max-w-5xl bg-warm-white dark:bg-neutral-900 rounded-[2.5rem] shadow-2xl overflow-hidden z-10 grid grid-cols-1 lg:grid-cols-12 max-h-[90vh]"
        >
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-warm-white dark:bg-neutral-800 border border-natural-brown/10 dark:border-warm-white/10 flex items-center justify-center text-natural-brown dark:text-warm-white hover:bg-natural-brown hover:text-white dark:hover:bg-golden-honey dark:hover:text-neutral-950 transition-all duration-300 z-30"
          >
            <FiX className="w-5 h-5" />
          </button>

          {/* Left Column: Product Showcase */}
          <div className="lg:col-span-5 bg-soft-beige dark:bg-neutral-850 p-8 flex items-center justify-center relative min-h-[300px] lg:min-h-full">
            <div className="absolute top-6 left-6 px-3 py-1 bg-organic-green text-warm-white text-[10px] uppercase font-bold tracking-widest rounded-full z-20">
              {product.category}
            </div>
            
            {/* Animated product image */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="w-64 h-64 lg:w-80 lg:h-80 relative"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain relative z-10 drop-shadow-xl"
              />
              <div className="absolute inset-4 bg-golden-honey/15 rounded-full blur-[40px] z-0" />
            </motion.div>
          </div>

          {/* Right Column: Copy & Actions */}
          <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between overflow-y-auto max-h-[85vh] lg:max-h-[90vh]">
            
            <div className="space-y-6 text-left">
              {/* Product Heading */}
              <div>
                <div className="flex items-center space-x-2 text-golden-honey mb-2">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className="w-4 h-4 fill-current" />
                  ))}
                  <span className="text-xs font-semibold text-natural-brown/70 dark:text-warm-white/70 ml-2">
                    {product.rating} (48 Reviews)
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-natural-brown dark:text-warm-white tracking-tight leading-tight">
                  {product.name}
                </h3>
                <p className="text-sm font-semibold text-organic-green dark:text-golden-honey font-body mt-1">
                  Pack Size: {product.weight}
                </p>
              </div>

              {/* Pricing & Cart Panel */}
              <div className="flex items-center justify-between p-4 bg-soft-beige dark:bg-neutral-850 rounded-2xl border border-natural-brown/5">
                <div>
                  <p className="text-[10px] uppercase font-semibold text-natural-brown/60 dark:text-warm-white/50 tracking-wider">
                    Special Organic Price
                  </p>
                  <p className="text-3xl font-bold font-heading text-natural-brown dark:text-golden-honey">
                    {product.price}
                  </p>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={handleAddToCart}
                    className={`flex items-center space-x-2 px-6 py-3 font-body text-sm font-semibold tracking-wider rounded-full transition-all duration-300 ${
                      added
                        ? 'bg-organic-green text-white'
                        : 'bg-natural-brown hover:bg-organic-green dark:bg-golden-honey dark:hover:bg-organic-green text-warm-white hover:text-white dark:text-neutral-950 dark:hover:text-white'
                    }`}
                  >
                    {added ? (
                      <>
                        <FiCheck className="w-4 h-4" />
                        <span>Added!</span>
                      </>
                    ) : (
                      <>
                        <FiShoppingBag className="w-4 h-4" />
                        <span>Add To Cart</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-natural-brown/85 dark:text-warm-white/80 leading-relaxed font-body font-light">
                {product.longDesc}
              </p>

              {/* Tab Selector */}
              <div className="border-b border-natural-brown/10 dark:border-warm-white/10 flex space-x-6">
                {(['benefits', 'nutrition', 'uses', 'reviews'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-sm font-medium pb-2 border-b-2 capitalize transition-all duration-300 font-body ${
                      activeTab === tab
                        ? 'border-organic-green text-organic-green dark:border-golden-honey dark:text-golden-honey font-semibold'
                        : 'border-transparent text-natural-brown/60 dark:text-warm-white/50 hover:text-natural-brown dark:hover:text-warm-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Tab Contents */}
              <div className="min-h-[160px] py-2">
                {activeTab === 'benefits' && (
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {product.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-sm text-natural-brown/80 dark:text-warm-white/70 font-light font-body">
                        <FiCheck className="text-organic-green w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === 'nutrition' && (
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-natural-brown/10 dark:border-warm-white/10 text-natural-brown/65 dark:text-warm-white/60">
                        <th className="py-2 font-semibold font-body">Nutrient</th>
                        <th className="py-2 text-right font-semibold font-body">Amount per 100g</th>
                      </tr>
                    </thead>
                    <tbody>
                      {product.nutrition.map((nut, idx) => (
                        <tr key={idx} className="border-b border-natural-brown/5 dark:border-warm-white/5 last:border-b-0 text-natural-brown/80 dark:text-warm-white/70">
                          <td className="py-2 font-body font-light">{nut.label}</td>
                          <td className="py-2 text-right font-body font-light font-semibold">{nut.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeTab === 'uses' && (
                  <ul className="space-y-2">
                    {product.uses.map((use, idx) => (
                      <li key={idx} className="text-sm text-natural-brown/80 dark:text-warm-white/70 font-light font-body list-disc pl-4">
                        {use}
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-4 max-h-[220px] overflow-y-auto pr-2">
                    {product.reviews.map((rev, idx) => (
                      <div key={idx} className="p-3 bg-soft-beige/50 dark:bg-neutral-800/40 rounded-xl space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-natural-brown dark:text-warm-white font-body">{rev.author}</span>
                          <span className="text-[10px] text-natural-brown/50 dark:text-warm-white/40">{rev.date}</span>
                        </div>
                        <div className="flex items-center text-golden-honey text-xs">
                          {[...Array(rev.rating)].map((_, i) => (
                            <FiStar key={i} className="fill-current" />
                          ))}
                        </div>
                        <p className="text-xs text-natural-brown/75 dark:text-warm-white/70 font-body font-light italic">
                          "{rev.comment}"
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* Storage Instructions & Footer */}
            <div className="pt-6 border-t border-natural-brown/10 dark:border-warm-white/10 text-left flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-natural-brown/65 dark:text-warm-white/60 space-y-2 sm:space-y-0">
              <p>🌱 Storage: {product.storage}</p>
              <p>🤝 Packaged under ISO & HACCP guidelines</p>
            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
