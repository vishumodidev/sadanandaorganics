import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiShoppingBag } from 'react-icons/fi';

interface NavbarProps {
  onCartClick?: () => void;
}

export default function Navbar({ onCartClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Process', href: '#process' },
    { name: 'Our Farms', href: '#farms' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Blogs', href: '#blogs' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? 'bg-warm-white/95 dark:bg-neutral-900/95 backdrop-blur-md shadow-sm border-b border-natural-brown/10 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex flex-col group">
          <span className="font-heading text-xl md:text-2xl font-bold tracking-widest text-natural-brown dark:text-warm-white transition-colors duration-300">
            SADANADA
          </span>
          <span className="text-[10px] uppercase font-body tracking-[0.25em] text-organic-green dark:text-golden-honey font-semibold">
            ORGANICS
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium tracking-wide text-natural-brown/85 hover:text-organic-green dark:text-warm-white/85 dark:hover:text-golden-honey transition-all duration-300 relative py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-organic-green dark:bg-golden-honey transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* CTA & Cart Icon */}
        <div className="hidden lg:flex items-center space-x-6">
          <button
            onClick={onCartClick}
            className="text-natural-brown hover:text-organic-green dark:text-warm-white dark:hover:text-golden-honey p-2 transition-all duration-300 relative"
            aria-label="Shopping Cart"
          >
            <FiShoppingBag className="w-5 h-5" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-organic-green rounded-full"></span>
          </button>
          <a
            href="#products"
            className="px-6 py-2.5 bg-natural-brown hover:bg-organic-green text-warm-white hover:text-white dark:bg-golden-honey dark:hover:bg-organic-green dark:text-neutral-900 dark:hover:text-white font-body text-sm font-semibold tracking-wider rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-[2px]"
          >
            Shop Now
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center space-x-4">
          <button
            onClick={onCartClick}
            className="text-natural-brown dark:text-warm-white p-2"
            aria-label="Cart"
          >
            <FiShoppingBag className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-natural-brown dark:text-warm-white focus:outline-none p-2"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[70px] bg-warm-white dark:bg-neutral-900 z-45 border-t border-natural-brown/10 transition-transform duration-300 ease-in-out">
          <div className="flex flex-col p-8 space-y-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-natural-brown hover:text-organic-green dark:text-warm-white dark:hover:text-golden-honey transition-colors duration-300 py-2 border-b border-natural-brown/5"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#products"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center px-6 py-3 bg-natural-brown text-warm-white font-body font-semibold tracking-wider rounded-full transition-colors duration-300 shadow"
            >
              Shop Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
