import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { FiStar, FiCheck } from 'react-icons/fi';

import 'swiper/css';
import 'swiper/css/pagination';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  review: string;
  rating: number;
  initials: string;
  avatarBg: string;
}

export default function Testimonials() {
  const reviews: Testimonial[] = [
    {
      id: 1,
      name: 'Aditi Mukherji',
      role: 'Nutritionist & Wellness Coach',
      review: 'As a nutritionist, I am highly selective about sweeteners. Sadanada\'s organic jaggery powder is a revelation. It is completely clean, sand-free, and tastes unbelievably rich. I recommend it to all my clients as a sugar replacement.',
      rating: 5,
      initials: 'AM',
      avatarBg: 'bg-organic-green/10 text-organic-green',
    },
    {
      id: 2,
      name: 'Vikram Shekhawat',
      role: 'Verified Buyer, Jaipur',
      review: 'I have tried multiple jaggery brands, but they either had sand residue or were overly salty. Sadanada\'s cubes are authentic, soft, and have that pure sugarcane aroma. The packaging is premium and seals perfectly.',
      rating: 5,
      initials: 'VS',
      avatarBg: 'bg-golden-honey/10 text-golden-honey',
    },
    {
      id: 3,
      name: 'Dr. Shruti Sen',
      role: 'Ayurvedic Practitioner',
      review: 'Jaggery processed without sulphur is rare. Sadanada Organics preserves all natural minerals. It is an outstanding therapeutic sweetener for cough, digestive health, and blood purification. Truly premium quality.',
      rating: 5,
      initials: 'SS',
      avatarBg: 'bg-natural-brown/10 text-natural-brown',
    },
    {
      id: 4,
      name: 'Meenakshi Iyer',
      role: 'Home Baker',
      review: 'I use Sadanada\'s liquid jaggery (Joni Bella) in my cakes and cookies. It gives a beautiful deep caramel color and moisture that you cannot get with regular sugar. Absolute kitchen essential!',
      rating: 5,
      initials: 'MI',
      avatarBg: 'bg-organic-green/10 text-organic-green',
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-24 bg-warm-white dark:bg-neutral-950 transition-colors duration-500 relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase font-bold tracking-[0.25em] text-organic-green dark:text-golden-honey mb-3">
            VERIFIED REVIEWS
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-natural-brown dark:text-warm-white">
            Nurturing Healthy Homes
          </h2>
          <div className="w-16 h-[2px] bg-golden-honey mx-auto mt-6" />
        </div>

        {/* Carousel Slider */}
        <div className="max-w-4xl mx-auto relative px-4 md:px-0">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true, el: '.swiper-custom-pagination' }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
            }}
            className="pb-16"
          >
            {reviews.map((rev) => (
              <SwiperSlide key={rev.id}>
                <div className="glass dark:glass-dark rounded-[2.2rem] p-8 md:p-10 shadow-sm text-left flex flex-col justify-between h-[320px] border border-natural-brown/15">
                  <div className="space-y-4">
                    {/* Star Ratings */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-golden-honey">
                        {[...Array(rev.rating)].map((_, i) => (
                          <FiStar key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <div className="flex items-center space-x-1 px-2 py-0.5 bg-organic-green/10 text-organic-green text-[9px] font-bold rounded-full">
                        <FiCheck className="w-3 h-3" />
                        <span>Verified</span>
                      </div>
                    </div>

                    {/* Review Copy */}
                    <p className="text-sm text-natural-brown/85 dark:text-warm-white/80 leading-relaxed font-body font-light italic line-clamp-5">
                      "{rev.review}"
                    </p>
                  </div>

                  {/* Reviewer Details */}
                  <div className="flex items-center space-x-4 mt-6 pt-4 border-t border-natural-brown/5 dark:border-warm-white/5">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm tracking-wider ${rev.avatarBg}`}>
                      {rev.initials}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-natural-brown dark:text-warm-white">{rev.name}</p>
                      <p className="text-[10px] text-natural-brown/60 dark:text-warm-white/50 font-body">{rev.role}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom navigation bullets */}
          <div className="swiper-custom-pagination flex justify-center space-x-2 mt-4" />
        </div>

      </div>
    </section>
  );
}
