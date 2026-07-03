import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { FiPhone, FiMail, FiMapPin, FiClock, FiMessageCircle, FiSend } from 'react-icons/fi';

export default function Contact() {
  const { ref: sectionRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 3000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 bg-warm-white dark:bg-neutral-950 transition-colors duration-500 relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase font-bold tracking-[0.25em] text-organic-green dark:text-golden-honey mb-3">
            GET IN TOUCH
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-natural-brown dark:text-warm-white">
            Connect With Sadanada Organics
          </h2>
          <div className="w-16 h-[2px] bg-golden-honey mx-auto mt-6" />
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Details & Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-8"
          >
            {/* Info Cards List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
              
              <div className="p-6 bg-soft-beige/50 dark:bg-neutral-900 rounded-2xl border border-natural-brown/5 space-y-3">
                <div className="w-10 h-10 rounded-full bg-organic-green/10 flex items-center justify-center text-organic-green">
                  <FiMapPin className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-natural-brown dark:text-warm-white">Farm Address</h3>
                <p className="text-xs text-natural-brown/70 dark:text-warm-white/60 leading-relaxed font-body font-light">
                  Sadanada Farmhouse, Mandya-Mysore Highway, Mandya District, Karnataka, India - 571401
                </p>
              </div>

              <div className="p-6 bg-soft-beige/50 dark:bg-neutral-900 rounded-2xl border border-natural-brown/5 space-y-3">
                <div className="w-10 h-10 rounded-full bg-golden-honey/10 flex items-center justify-center text-golden-honey">
                  <FiClock className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-natural-brown dark:text-warm-white">Working Hours</h3>
                <p className="text-xs text-natural-brown/70 dark:text-warm-white/60 leading-relaxed font-body font-light">
                  Monday to Saturday<br />
                  08:00 AM — 06:00 PM IST<br />
                  Visitor appointments recommended.
                </p>
              </div>

              <div className="p-6 bg-soft-beige/50 dark:bg-neutral-900 rounded-2xl border border-natural-brown/5 space-y-3">
                <div className="w-10 h-10 rounded-full bg-natural-brown/10 flex items-center justify-center text-natural-brown dark:text-golden-honey">
                  <FiPhone className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-natural-brown dark:text-warm-white">Call Support</h3>
                <p className="text-xs text-natural-brown/70 dark:text-warm-white/60 leading-relaxed font-body font-light">
                  General: +91 94812 34567<br />
                  Wholesale: +91 94812 76543
                </p>
              </div>

              <div className="p-6 bg-soft-beige/50 dark:bg-neutral-900 rounded-2xl border border-natural-brown/5 space-y-3">
                <div className="w-10 h-10 rounded-full bg-organic-green/10 flex items-center justify-center text-organic-green">
                  <FiMail className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-natural-brown dark:text-warm-white">Email Address</h3>
                <p className="text-xs text-natural-brown/70 dark:text-warm-white/60 leading-relaxed font-body font-light">
                  hello@sadanadaorganics.com<br />
                  exports@sadanadaorganics.com
                </p>
              </div>

            </div>

            {/* Direct Instant CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/919481234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-6 py-3.5 bg-[#25D366] text-white font-body text-xs font-semibold tracking-wider rounded-full transition-all duration-300 shadow hover:shadow-lg hover:-translate-y-[2px]"
              >
                <FiMessageCircle className="w-5 h-5 fill-current" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href="tel:+919481234567"
                className="flex items-center space-x-2 px-6 py-3.5 border border-natural-brown/20 dark:border-warm-white/20 text-natural-brown dark:text-warm-white hover:bg-natural-brown hover:text-white dark:hover:bg-golden-honey dark:hover:text-neutral-950 font-body text-xs font-semibold tracking-wider rounded-full transition-all duration-300 hover:-translate-y-[2px]"
              >
                <FiPhone className="w-4.5 h-4.5" />
                <span>Call Us Direct</span>
              </a>
            </div>

            {/* Embedded interactive Google Map iframe */}
            <div className="w-full h-[250px] rounded-[2rem] overflow-hidden shadow-sm border border-natural-brown/5">
              <iframe
                title="Sadanada Organic farm location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124803.95353594895!2d76.81525735626999!3d12.522695543781283!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bafbe0d4cf965cb%3A0xbcf0cf2e2697b69c!2sMandya%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale opacity-85 dark:invert"
                allowFullScreen
                loading="lazy"
              />
            </div>

          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 glass dark:glass-dark p-8 md:p-12 rounded-[2.5rem] shadow-sm text-left border border-natural-brown/15 relative"
          >
            <h3 className="text-2xl font-bold text-natural-brown dark:text-warm-white tracking-tight mb-2">
              Send an Inquiry
            </h3>
            <p className="text-xs text-natural-brown/70 dark:text-warm-white/60 font-body font-light mb-8">
              Fill out this form and our family farm office will contact you within 24 business hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="space-y-1">
                <label htmlFor="name" className="text-[10px] uppercase font-bold tracking-widest text-natural-brown/60 dark:text-warm-white/50 block">Your Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-5 py-3.5 bg-warm-white dark:bg-neutral-800 border border-natural-brown/10 dark:border-warm-white/10 rounded-2xl focus:outline-none focus:border-organic-green dark:focus:border-golden-honey text-sm transition-colors duration-300 text-natural-brown dark:text-warm-white"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="email" className="text-[10px] uppercase font-bold tracking-widest text-natural-brown/60 dark:text-warm-white/50 block">Email Address</label>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder="e.g. rahul@example.com"
                  className="w-full px-5 py-3.5 bg-warm-white dark:bg-neutral-800 border border-natural-brown/10 dark:border-warm-white/10 rounded-2xl focus:outline-none focus:border-organic-green dark:focus:border-golden-honey text-sm transition-colors duration-300 text-natural-brown dark:text-warm-white"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="phone" className="text-[10px] uppercase font-bold tracking-widest text-natural-brown/60 dark:text-warm-white/50 block">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  required
                  placeholder="e.g. +91 98765 43210"
                  className="w-full px-5 py-3.5 bg-warm-white dark:bg-neutral-800 border border-natural-brown/10 dark:border-warm-white/10 rounded-2xl focus:outline-none focus:border-organic-green dark:focus:border-golden-honey text-sm transition-colors duration-300 text-natural-brown dark:text-warm-white"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="message" className="text-[10px] uppercase font-bold tracking-widest text-natural-brown/60 dark:text-warm-white/50 block">Message Details</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  placeholder="Tell us what you are looking for (Wholesale requirements, sample requests, or personal orders)..."
                  className="w-full px-5 py-3.5 bg-warm-white dark:bg-neutral-800 border border-natural-brown/10 dark:border-warm-white/10 rounded-2xl focus:outline-none focus:border-organic-green dark:focus:border-golden-honey text-sm transition-colors duration-300 text-natural-brown dark:text-warm-white"
                />
              </div>

              <button
                type="submit"
                className={`w-full flex items-center justify-center space-x-2 py-4 font-body text-sm font-semibold tracking-wider rounded-full transition-all duration-300 shadow-md ${
                  formSubmitted
                    ? 'bg-organic-green text-white'
                    : 'bg-natural-brown hover:bg-organic-green dark:bg-golden-honey dark:hover:bg-organic-green text-warm-white hover:text-white dark:text-neutral-950 dark:hover:text-white'
                }`}
              >
                {formSubmitted ? (
                  <span>Message Sent Successfully!</span>
                ) : (
                  <>
                    <FiSend className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
