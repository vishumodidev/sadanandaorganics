import { FiInstagram, FiFacebook, FiYoutube, FiArrowRight } from 'react-icons/fi';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-soft-beige dark:bg-neutral-900 border-t border-natural-brown/10 dark:border-warm-white/10 pt-20 pb-10 transition-colors duration-500 text-left">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16">
        
        {/* Brand Block */}
        <div className="lg:col-span-4 space-y-6">
          <div className="flex flex-col">
            <span className="font-heading text-2xl font-bold tracking-widest text-natural-brown dark:text-warm-white">
              SADANADA
            </span>
            <span className="text-[10px] uppercase font-body tracking-[0.25em] text-organic-green dark:text-golden-honey font-semibold">
              ORGANICS
            </span>
          </div>
          <p className="text-xs text-natural-brown/70 dark:text-warm-white/60 font-body font-light leading-relaxed max-w-sm">
            India\'s most premium certified chemical-free organic jaggery. Cultivated ethically, boiled traditionally, and packaged hygienically to preserve raw life minerals.
          </p>
          <div className="flex space-x-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-warm-white dark:bg-neutral-800 flex items-center justify-center text-natural-brown dark:text-warm-white hover:bg-organic-green hover:text-white dark:hover:bg-golden-honey dark:hover:text-neutral-950 transition-colors duration-300 shadow-sm"
              aria-label="Instagram Link"
            >
              <FiInstagram className="w-4 h-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-warm-white dark:bg-neutral-800 flex items-center justify-center text-natural-brown dark:text-warm-white hover:bg-organic-green hover:text-white dark:hover:bg-golden-honey dark:hover:text-neutral-950 transition-colors duration-300 shadow-sm"
              aria-label="Facebook Link"
            >
              <FiFacebook className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-warm-white dark:bg-neutral-800 flex items-center justify-center text-natural-brown dark:text-warm-white hover:bg-organic-green hover:text-white dark:hover:bg-golden-honey dark:hover:text-neutral-950 transition-colors duration-300 shadow-sm"
              aria-label="YouTube Link"
            >
              <FiYoutube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs uppercase font-bold tracking-[0.2em] text-natural-brown dark:text-warm-white">
            Quick Links
          </h4>
          <ul className="space-y-2 text-xs font-body font-light text-natural-brown/75 dark:text-warm-white/70">
            <li><a href="#home" className="hover:text-organic-green dark:hover:text-golden-honey transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-organic-green dark:hover:text-golden-honey transition-colors">About Us</a></li>
            <li><a href="#process" className="hover:text-organic-green dark:hover:text-golden-honey transition-colors">Our Process</a></li>
            <li><a href="#farms" className="hover:text-organic-green dark:hover:text-golden-honey transition-colors">Our Farms</a></li>
            <li><a href="#faq" className="hover:text-organic-green dark:hover:text-golden-honey transition-colors">FAQs</a></li>
          </ul>
        </div>

        {/* Products Navigation */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs uppercase font-bold tracking-[0.2em] text-natural-brown dark:text-warm-white">
            Our Products
          </h4>
          <ul className="space-y-2 text-xs font-body font-light text-natural-brown/75 dark:text-warm-white/70">
            <li><a href="#products" className="hover:text-organic-green dark:hover:text-golden-honey transition-colors">Jaggery Powder</a></li>
            <li><a href="#products" className="hover:text-organic-green dark:hover:text-golden-honey transition-colors">Jaggery Cubes</a></li>
            <li><a href="#products" className="hover:text-organic-green dark:hover:text-golden-honey transition-colors">Liquid Joni Bella</a></li>
            <li><a href="#products" className="hover:text-organic-green dark:hover:text-golden-honey transition-colors">Herbal Candies</a></li>
            <li><a href="#products" className="hover:text-organic-green dark:hover:text-golden-honey transition-colors">Medium Soft Blocks</a></li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="lg:col-span-4 space-y-4">
          <h4 className="text-xs uppercase font-bold tracking-[0.2em] text-natural-brown dark:text-warm-white">
            Purity Newsletter
          </h4>
          <p className="text-xs text-natural-brown/70 dark:text-warm-white/60 font-body font-light leading-relaxed">
            Subscribe to receive organic wellness articles, farmhouse recipes, and exclusive seasonal harvest discounts.
          </p>

          <form onSubmit={handleSubscribe} className="flex relative">
            <input
              type="email"
              required
              placeholder={subscribed ? 'Subscribed!' : 'Enter your email'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-3 bg-warm-white dark:bg-neutral-800 border border-natural-brown/10 dark:border-warm-white/10 rounded-full focus:outline-none focus:border-organic-green dark:focus:border-golden-honey text-xs text-natural-brown dark:text-warm-white pr-12 transition-colors duration-300"
              disabled={subscribed}
            />
            <button
              type="submit"
              className="absolute right-1 top-1 bottom-1 w-9 h-9 rounded-full bg-natural-brown dark:bg-golden-honey text-warm-white dark:text-neutral-950 flex items-center justify-center hover:bg-organic-green dark:hover:bg-organic-green dark:hover:text-white transition-colors duration-300 shadow cursor-pointer"
              aria-label="Subscribe"
            >
              <FiArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

      {/* Copyright Divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-natural-brown/10 dark:border-warm-white/10 flex flex-col sm:flex-row items-center justify-between text-[10px] text-natural-brown/50 dark:text-warm-white/40 space-y-4 sm:space-y-0 font-body">
        <p>© {new Date().getFullYear()} Sadanada Organics. All rights reserved. Made in Mandya, India.</p>
        <div className="flex space-x-6">
          <a href="#contact" className="hover:underline">Privacy Policy</a>
          <a href="#contact" className="hover:underline">Terms of Service</a>
          <a href="#contact" className="hover:underline">Wholesale License</a>
        </div>
      </div>
    </footer>
  );
}
