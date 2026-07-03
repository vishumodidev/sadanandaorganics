import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiEye, FiHeart, FiShoppingBag, FiStar, FiAlertCircle } from 'react-icons/fi';
import ProductPopup, { type ProductType } from './ProductPopup';

interface FeaturedProductsProps {
  onAddToCart: (product: any) => void;
}

const PRODUCTS_DATA: ProductType[] = [
  {
    id: 'prod-powder',
    name: 'Organic Jaggery Powder (Fine Sugar Substitute)',
    category: 'Powder',
    price: '₹180',
    weight: '500g',
    rating: 4.9,
    image: '/images/hero_jaggery.png',
    shortDesc: 'Finely ground, fully moisture-controlled organic jaggery powder that dissolves instantly in coffee, tea, and milk.',
    longDesc: 'Our organic jaggery powder is made from organically grown sugarcane using traditional chemical-free boiling. It is sun-dried and finely ground to ensure a smooth, free-flowing consistency. Unlike refined white sugar, it retains its natural molasses content and mineral profile, making it a perfect daily health alternative for beverages and baking.',
    benefits: [
      'Dissolves instantly in tea & coffee',
      'Naturally rich in Iron & Magnesium',
      'Provides sustained energy release',
      'Improves digestion after meals'
    ],
    uses: [
      'Use 1:1 as a substitute for white sugar in tea, coffee, and shakes.',
      'Excellent for dusting over oats, breakfast cereals, and pancakes.',
      'Ideal for traditional baking, cakes, and pudding mixes.'
    ],
    nutrition: [
      { label: 'Energy', value: '383 kcal' },
      { label: 'Carbohydrates', value: '95.6 g' },
      { label: 'Iron', value: '11.4 mg' },
      { label: 'Magnesium', value: '80.0 mg' },
      { label: 'Potassium', value: '1050 mg' }
    ],
    storage: 'Store in an airtight ceramic or glass jar in a cool, dry place. Keep away from direct moisture.',
    reviews: [
      { author: 'Meera R.', rating: 5, comment: 'Dissolves easily, has a beautiful earthy flavor. Replaced sugar in my morning filter coffee completely!', date: '12 May 2026' },
      { author: 'Rajesh K.', rating: 5, comment: 'Clean, sand-free jaggery powder. Very premium quality packaging.', date: '28 April 2026' }
    ]
  },
  {
    id: 'prod-cube',
    name: 'Traditional Jaggery Cubes (Solid Delights)',
    category: 'Cube',
    price: '₹160',
    weight: '500g',
    rating: 4.8,
    image: '/images/hero_jaggery.png',
    shortDesc: 'Convenient, bite-sized blocks of pure jaggery. Ideal for daily snacking and preparation of Indian sweets.',
    longDesc: 'Prepared in highly hygienic stainless steel cooling trays, our jaggery cubes are shaped into uniform, bite-sized portions for daily convenience. We avoid synthetic binders or hardening agents, ensuring the cubes remain soft enough to crush yet solid enough to store easily. Perfect for direct consumption or dropping into cooking pots.',
    benefits: [
      'Uniform bite-sized luxury portions',
      'Free from chemical hardeners',
      'Aids respiratory and throat health',
      'Excellent post-meal digestion booster'
    ],
    uses: [
      'Consume directly after lunch or dinner to satisfy sweet cravings.',
      'Drop cubes directly into hot kheer, payasam, or sweet dal.',
      'Crush and mix with ghee to serve with bajra roti or parathas.'
    ],
    nutrition: [
      { label: 'Energy', value: '385 kcal' },
      { label: 'Carbohydrates', value: '96.2 g' },
      { label: 'Iron', value: '12.1 mg' },
      { label: 'Calcium', value: '80.0 mg' },
      { label: 'Phosphorus', value: '40.0 mg' }
    ],
    storage: 'Keep in dry conditions. Avoid picking with wet hands.',
    reviews: [
      { author: 'Aman S.', rating: 5, comment: 'Extremely soft and tasty. You can tell there is no chemicals by the color and texture.', date: '04 June 2026' },
      { author: 'Latha M.', rating: 4, comment: 'Great taste, perfect size blocks. My kids love eating these post dinner.', date: '18 May 2026' }
    ]
  },
  {
    id: 'prod-liquid',
    name: 'Premium Joni Bella (Nectar Liquid Jaggery)',
    category: 'Liquid',
    price: '₹240',
    weight: '450g',
    rating: 4.9,
    image: '/images/hero_jaggery.png',
    shortDesc: 'A rich, dark golden amber syrup. Sadanada\'s signature liquid jaggery, loaded with active plant-nutrients.',
    longDesc: 'Joni Bella (liquid jaggery) is a legendary delicacy from Karnataka. We extract it during the intermediate boiling stage, capturing the sugarcane syrup at its peak liquid richness. It is packed in thick luxury glass bottles to preserve its natural viscosity, complex caramel flavor profile, and active botanical compounds. It acts as an elite organic honey substitute.',
    benefits: [
      'Perfect alternative to honey or maple syrup',
      'High in immune-boosting antioxidants',
      'Instantly bio-available iron source',
      '100% pure syrup, zero added water'
    ],
    uses: [
      'Drizzle over hot dosas, idlis, appams, or chapatis.',
      'Stir into curd, yogurt, or milkshakes for natural sweetness.',
      'Substitute for honey in salad dressings or glazes.'
    ],
    nutrition: [
      { label: 'Energy', value: '312 kcal' },
      { label: 'Carbohydrates', value: '78.0 g' },
      { label: 'Iron', value: '14.2 mg' },
      { label: 'Potassium', value: '1200 mg' },
      { label: 'Sodium', value: '30.0 mg' }
    ],
    storage: 'Refrigerate after opening to maintain viscosity and taste over months.',
    reviews: [
      { author: 'Vikas P.', rating: 5, comment: 'This Joni Bella is pure bliss. It flows beautifully and tastes incredible with butter and dosa.', date: '21 June 2026' },
      { author: 'Sita H.', rating: 5, comment: 'Very thick and authentic. A must-buy for anyone looking for real liquid jaggery.', date: '02 June 2026' }
    ]
  },
  {
    id: 'prod-candy',
    name: 'Herbal Jaggery Candies (Ginger & Cardamom)',
    category: 'Candy',
    price: '₹210',
    weight: '250g',
    rating: 4.7,
    image: '/images/hero_jaggery.png',
    shortDesc: 'Soothing organic candies infused with dried ginger, black pepper, and green cardamom to boost throat health.',
    longDesc: 'These wellness candies are crafted by blending high-sucrose jaggery with ground herbal extracts of ginger, green cardamom, and black pepper. They act as a natural throat lozenge, traditional digestive candy, and a healthy snack for both children and adults. Free from corn syrups, sugar coating, or chemical glazes.',
    benefits: [
      'Infused with warming organic spices',
      'Soothes throat irritation & cough',
      'Great digestive aid for travel',
      '100% natural, child-safe snack'
    ],
    uses: [
      'Suck slowly after meals to assist digestion.',
      'Pop one during travel or cold season to soothe the throat.',
      'Dissolve in warm water to make a quick herbal decoction (Kashaya).'
    ],
    nutrition: [
      { label: 'Energy', value: '380 kcal' },
      { label: 'Carbohydrates', value: '94.8 g' },
      { label: 'Ginger Extract', value: '2500 mg' },
      { label: 'Cardamom', value: '800 mg' },
      { label: 'Iron', value: '10.8 mg' }
    ],
    storage: 'Keep in a cool, dark, dry place in its zipper pouch. Prevent exposure to heat.',
    reviews: [
      { author: 'Dr. Suresh V.', rating: 5, comment: 'Excellent formulation. The ginger gives a perfect spicy kick that instantly cures tickling throats.', date: '15 June 2026' },
      { author: 'Nisha D.', rating: 4, comment: 'Very fresh and medicinal yet sweet. The cardboard packaging is very nice too.', date: '30 May 2026' }
    ]
  },
  {
    id: 'prod-medium',
    name: 'Semi-Soft Medium Jaggery Blocks (Beli Bella)',
    category: 'Medium',
    price: '₹150',
    weight: '500g',
    rating: 4.8,
    image: '/images/hero_jaggery.png',
    shortDesc: 'Traditional medium-soft jaggery blocks. Recreates the pure, rich farmhouse flavor from ancient Karnataka villages.',
    longDesc: 'Our Medium Beli Bella blocks represent the most rustic form of organic jaggery. Slightly soft and fudgy in texture, they contain a higher density of raw sugarcane molasses. This results in a deeper dark-amber color and an intensely rich taste profile that is highly coveted for preparing authentic festive dishes.',
    benefits: [
      'Rich in natural trace minerals',
      'Deep, complex molasses flavor',
      'Easily crushable, soft fudge texture',
      'Zero preservatives or artificial salts'
    ],
    uses: [
      'Perfect for making traditional Obbattu (Holige) stuffing.',
      'Mix with shredded coconut for sweet filling mixtures.',
      'Eat directly as a sweet snack with roasted peanuts.'
    ],
    nutrition: [
      { label: 'Energy', value: '387 kcal' },
      { label: 'Carbohydrates', value: '95.2 g' },
      { label: 'Iron', value: '13.0 mg' },
      { label: 'Calcium', value: '90.0 mg' },
      { label: 'Magnesium', value: '85.0 mg' }
    ],
    storage: 'Keep wrapped in clean butter paper inside a dry wooden or glass container.',
    reviews: [
      { author: 'Kiran G.', rating: 5, comment: 'Reminds me of my grandmother\'s village farm house. Truly authentic flavor!', date: '19 June 2026' },
      { author: 'Deepa V.', rating: 5, comment: 'Super soft blocks, easy to cut. Perfect color and texture.', date: '11 June 2026' }
    ]
  }
];

export default function FeaturedProducts({ onAddToCart }: FeaturedProductsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);

  const categories = ['All', 'Powder', 'Cube', 'Liquid', 'Candy', 'Medium'];

  const filteredProducts = selectedCategory === 'All'
    ? PRODUCTS_DATA
    : PRODUCTS_DATA.filter(p => p.category === selectedCategory);

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter(item => item !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  return (
    <section
      id="products"
      className="py-24 bg-warm-white dark:bg-neutral-950 transition-colors duration-500 relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase font-bold tracking-[0.25em] text-organic-green dark:text-golden-honey mb-3">
            ORGANIC PANTRY
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-natural-brown dark:text-warm-white">
            Explore Our Signature Range
          </h2>
          <div className="w-16 h-[2px] bg-golden-honey mx-auto mt-6" />
        </div>

        {/* Category Filters Bar */}
        <div className="flex justify-center mb-12 overflow-x-auto pb-4">
          <div className="flex space-x-2 p-1.5 bg-soft-beige dark:bg-neutral-900 rounded-full border border-natural-brown/5 max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase font-body transition-all duration-300 relative ${
                  selectedCategory === cat
                    ? 'text-white dark:text-neutral-950'
                    : 'text-natural-brown/70 dark:text-warm-white/70 hover:text-natural-brown dark:hover:text-warm-white'
                }`}
              >
                <span className="relative z-10">{cat}</span>
                {selectedCategory === cat && (
                  <motion.div
                    layoutId="activeCategoryPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-natural-brown dark:bg-golden-honey rounded-full z-0"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const inWishlist = wishlist.includes(product.id);
              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setSelectedProduct(product)}
                  className="glass dark:glass-dark rounded-[2.2rem] p-6 shadow-sm hover:shadow-xl transition-all duration-300 text-left flex flex-col justify-between group cursor-pointer relative overflow-hidden"
                >
                  
                  {/* Floating Action Triggers */}
                  <div className="absolute top-6 right-6 z-20 flex flex-col space-y-2 lg:opacity-0 lg:translate-x-4 lg:group-hover:opacity-100 lg:group-hover:translate-x-0 transition-all duration-300">
                    <button
                      onClick={(e) => toggleWishlist(product.id, e)}
                      className={`w-9 h-9 rounded-full bg-white dark:bg-neutral-800 shadow-md border border-natural-brown/5 flex items-center justify-center transition-colors duration-300 ${
                        inWishlist ? 'text-red-500' : 'text-natural-brown dark:text-warm-white hover:text-red-500'
                      }`}
                      aria-label="Add to Wishlist"
                    >
                      <FiHeart className={`w-4.5 h-4.5 ${inWishlist ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProduct(product);
                      }}
                      className="w-9 h-9 rounded-full bg-white dark:bg-neutral-800 shadow-md border border-natural-brown/5 flex items-center justify-center text-natural-brown dark:text-warm-white hover:text-organic-green transition-colors duration-300"
                      aria-label="Quick View"
                    >
                      <FiEye className="w-4.5 h-4.5" />
                    </button>
                  </div>

                  {/* Card Main Block */}
                  <div>
                    {/* Badge */}
                    <div className="px-3 py-1 bg-organic-green/10 text-organic-green text-[9px] uppercase font-bold tracking-widest rounded-full w-fit mb-4">
                      {product.category}
                    </div>

                    {/* Image Area */}
                    <div className="relative aspect-square w-full bg-soft-beige dark:bg-neutral-900 rounded-[1.8rem] flex items-center justify-center overflow-hidden mb-6 p-6">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-48 h-48 object-contain transition-transform duration-500 group-hover:scale-108 drop-shadow-lg"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-natural-brown/5 to-transparent pointer-events-none" />
                    </div>

                    {/* Rating */}
                    <div className="flex items-center text-golden-honey text-xs mb-2">
                      {[...Array(5)].map((_, i) => (
                        <FiStar key={i} className="fill-current" />
                      ))}
                      <span className="text-[10px] text-natural-brown/60 dark:text-warm-white/55 ml-2 font-medium">
                        {product.rating} (Verified)
                      </span>
                    </div>

                    {/* Name & Short Description */}
                    <h3 className="text-lg font-bold text-natural-brown dark:text-warm-white leading-snug mb-2 group-hover:text-organic-green dark:group-hover:text-golden-honey transition-colors duration-300">
                      {product.name}
                    </h3>
                    <p className="text-xs text-natural-brown/70 dark:text-warm-white/60 leading-relaxed font-body font-light mb-4">
                      {product.shortDesc}
                    </p>
                  </div>

                  {/* Pricing & Add to Cart Action */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-natural-brown/5 dark:border-warm-white/5">
                    <div>
                      <span className="text-[9px] uppercase font-semibold text-natural-brown/50 dark:text-warm-white/40 block">Price ({product.weight})</span>
                      <span className="text-xl font-bold font-heading text-natural-brown dark:text-warm-white">{product.price}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(product);
                      }}
                      className="p-3 bg-natural-brown hover:bg-organic-green dark:bg-golden-honey dark:hover:bg-organic-green text-warm-white hover:text-white dark:text-neutral-950 dark:hover:text-white rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-[2px]"
                      aria-label="Add to Cart"
                    >
                      <FiShoppingBag className="w-4 h-4" />
                    </button>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="py-20 flex flex-col items-center justify-center text-natural-brown/60">
            <FiAlertCircle className="w-12 h-12 text-golden-honey mb-4" />
            <p className="text-lg font-body font-semibold">No products in this category yet.</p>
            <p className="text-sm font-body font-light">We are working on bringing these to our premium shelf soon.</p>
          </div>
        )}

      </div>

      {/* Product details lightbox modal */}
      <ProductPopup
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={onAddToCart}
      />
    </section>
  );
}
