import { useState, useEffect } from 'react';
import { FiArrowUp, FiPhone, FiMessageCircle, FiSun, FiMoon } from 'react-icons/fi';
import { AnimatePresence, motion } from 'framer-motion';

export default function FloatingElements() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Scroll event listener for scroll-to-top button
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);

    // Initial check for dark mode
    const storedPref = localStorage.getItem('theme');
    const systemPref = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (storedPref === 'dark' || (!storedPref && systemPref)) {
      document.documentElement.classList.add('dark');
      setIsDarkMode(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDarkMode(false);
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-4 items-center">
      
      {/* Scroll to Top Trigger */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full bg-natural-brown hover:bg-organic-green dark:bg-golden-honey dark:hover:bg-organic-green text-warm-white hover:text-white dark:text-neutral-950 dark:hover:text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
            aria-label="Scroll to Top"
          >
            <FiArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Dark Mode switcher toggle */}
      <button
        onClick={toggleDarkMode}
        className="w-12 h-12 rounded-full bg-warm-white dark:bg-neutral-800 border border-natural-brown/10 dark:border-warm-white/10 flex items-center justify-center shadow-lg hover:shadow-xl text-natural-brown dark:text-golden-honey hover:text-organic-green dark:hover:text-white transition-all duration-300 cursor-pointer"
        aria-label="Toggle Dark Mode"
      >
        {isDarkMode ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
      </button>

      {/* WhatsApp float trigger */}
      <a
        href="https://wa.me/919481234567"
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-108 transition-all duration-300"
        aria-label="Contact via WhatsApp"
      >
        <FiMessageCircle className="w-6 h-6 fill-current" />
      </a>

      {/* Call float support trigger */}
      <a
        href="tel:+919481234567"
        className="w-12 h-12 rounded-full bg-organic-green hover:bg-natural-brown dark:bg-neutral-800 dark:hover:bg-golden-honey text-white dark:text-golden-honey dark:hover:text-neutral-950 flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-108 transition-all duration-300"
        aria-label="Call support line"
      >
        <FiPhone className="w-5 h-5" />
      </a>

    </div>
  );
}
