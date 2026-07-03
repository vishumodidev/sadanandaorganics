import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import ProcessTimeline from './components/ProcessTimeline';
import FeaturedProducts from './components/FeaturedProducts';
import Benefits from './components/Benefits';
import FounderStory from './components/FounderStory';
import FarmsGallery from './components/FarmsGallery';
import VideoTour from './components/VideoTour';
import Testimonials from './components/Testimonials';
import Numbers from './components/Numbers';
import Certificates from './components/Certificates';
import Blogs from './components/Blogs';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingElements from './components/FloatingElements';
import { AnimatePresence, motion } from 'framer-motion';
import { FiX, FiCheckCircle } from 'react-icons/fi';

export default function App() {
  const [cart, setCart] = useState<any[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (product: any) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });

    setToastMessage(`Added ${product.weight} of ${product.name.split(' (')[0]} to your cart.`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleWatchVideo = () => {
    const el = document.getElementById('video-tour');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => {
    const numericPrice = parseInt(item.price.replace('₹', ''));
    return sum + numericPrice * item.quantity;
  }, 0);

  return (
    <div className="relative min-h-screen bg-warm-white dark:bg-neutral-950 transition-colors duration-500 overflow-x-hidden text-natural-brown dark:text-warm-white">
      {/* 1. Sticky Navbar */}
      <Navbar onCartClick={() => setIsCartOpen(true)} />

      {/* 2. Hero Section */}
      <Hero onWatchVideoClick={handleWatchVideo} />

      {/* 3. About Section */}
      <About />

      {/* 4. Why Choose Us */}
      <WhyChooseUs />

      {/* 5. Manufacturing Process Timeline */}
      <ProcessTimeline />

      {/* 6. Featured Products */}
      <FeaturedProducts onAddToCart={handleAddToCart} />

      {/* 7. Benefits Section */}
      <Benefits />

      {/* 8. Founder Story */}
      <FounderStory />

      {/* 9. Our Farms Gallery */}
      <FarmsGallery />

      {/* 10. Video Section */}
      <VideoTour />

      {/* 11. Customer Testimonials */}
      <Testimonials />

      {/* 12. Numbers Section */}
      <Numbers />

      {/* 13. Certificates */}
      <Certificates />

      {/* 14. Blogs */}
      <Blogs />

      {/* 15. FAQ Accordions */}
      <FAQ />

      {/* 16. Contact Section */}
      <Contact />

      {/* 17. Footer */}
      <Footer />

      {/* 18. Floating Controllers */}
      <FloatingElements />

      {/* Shopping Cart Drawer (Slide-out Glassmorphism Pane) */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-55 flex justify-end pointer-events-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm z-10"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md bg-warm-white/95 dark:bg-neutral-900/95 backdrop-blur-md shadow-2xl h-full flex flex-col justify-between p-8 border-l border-natural-brown/10 dark:border-warm-white/10 z-20"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-6 border-b border-natural-brown/10 dark:border-warm-white/10">
                  <h3 className="text-xl font-bold tracking-tight text-natural-brown dark:text-warm-white">
                    Your Organic Cart ({totalItems})
                  </h3>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="w-8 h-8 rounded-full border border-natural-brown/10 dark:border-warm-white/10 flex items-center justify-center hover:bg-natural-brown hover:text-white dark:hover:bg-golden-honey dark:hover:text-neutral-900 transition-colors"
                  >
                    <FiX className="w-4 h-4" />
                  </button>
                </div>

                {/* Cart Items List */}
                <div className="mt-8 space-y-6 overflow-y-auto max-h-[60vh] pr-2">
                  {cart.length === 0 ? (
                    <div className="py-20 text-center text-natural-brown/50 dark:text-warm-white/40">
                      <p className="text-sm font-light">Your shopping cart is currently empty.</p>
                      <button
                        onClick={() => setIsCartOpen(false)}
                        className="text-xs font-bold text-organic-green dark:text-golden-honey mt-2 hover:underline"
                      >
                        Start adding organic jaggery
                      </button>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center space-x-4 pb-4 border-b border-natural-brown/5 dark:border-warm-white/5"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-contain bg-soft-beige dark:bg-neutral-800 rounded-xl"
                        />
                        <div className="flex-grow text-left">
                          <h4 className="text-sm font-bold text-natural-brown dark:text-warm-white line-clamp-1">
                            {item.name.split(' (')[0]}
                          </h4>
                          <p className="text-xs text-organic-green dark:text-golden-honey font-semibold">
                            {item.weight} × {item.quantity}
                          </p>
                          <p className="text-xs text-natural-brown/60 dark:text-warm-white/50">
                            Price: {item.price}
                          </p>
                        </div>
                        <button
                          onClick={() => handleRemoveFromCart(item.id)}
                          className="text-xs text-red-500 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Checkout Summary panel */}
              {cart.length > 0 && (
                <div className="pt-6 border-t border-natural-brown/10 dark:border-warm-white/10 space-y-4">
                  <div className="flex items-center justify-between text-sm font-body">
                    <span className="text-natural-brown/70 dark:text-warm-white/70">Subtotal Amount</span>
                    <span className="font-bold text-lg text-natural-brown dark:text-warm-white">₹{totalPrice}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-organic-green uppercase font-bold tracking-wider">
                    <span>🌱 Free Home Delivery Active</span>
                  </div>
                  <button
                    onClick={() => {
                      alert('Thank you for choosing Sadanada Organics! Order processing is simulated.');
                      setCart([]);
                      setIsCartOpen(false);
                    }}
                    className="w-full py-4 bg-natural-brown hover:bg-organic-green dark:bg-golden-honey dark:hover:bg-organic-green text-warm-white hover:text-white dark:text-neutral-900 dark:hover:text-white font-body text-sm font-bold tracking-wider rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Success Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-8 left-1/2 z-55 w-full max-w-sm px-6 py-4 glass dark:glass-dark rounded-2xl shadow-2xl flex items-center space-x-3 border border-organic-green/30"
          >
            <FiCheckCircle className="text-organic-green w-5 h-5 flex-shrink-0" />
            <span className="text-xs font-semibold text-natural-brown dark:text-warm-white text-left font-body">
              {toastMessage}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
