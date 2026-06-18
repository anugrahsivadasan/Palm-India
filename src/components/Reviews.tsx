import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { motion } from 'framer-motion';
import { MdStar } from 'react-icons/md';
import { customerReviews } from '../data/dummyData';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export const Reviews: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-palm-green font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm mb-2"
          >
            Client Testimonials
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-palm-dark"
          >
            Google Reviews & Stories
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[2px] bg-palm-orange mx-auto my-5"
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm sm:text-base text-palm-dark/70 font-light"
          >
            Hear from families and companies who trusted us to bring signature South Indian flavors and impeccable hospitality to their most special celebrations.
          </motion.p>
        </div>

        {/* Carousel Slider */}
        <div className="relative px-2 sm:px-8">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={true}
            breakpoints={{
              640: {
                slidesPerView: 1.5,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="pb-16"
          >
            {customerReviews.map((review) => (
              <SwiperSlide key={review.id} className="h-auto">
                <div className="bg-palm-cream/35 border border-palm-gold/15 p-8 rounded-3xl h-full flex flex-col justify-between hover:shadow-md hover:border-palm-orange/20 transition-all duration-300">
                  <div>
                    {/* Header: Author & Star rating */}
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h4 className="font-serif text-base sm:text-lg font-bold text-palm-dark">
                          {review.author}
                        </h4>
                        <span className="text-[11px] font-semibold text-palm-green uppercase tracking-wider bg-white px-2.5 py-0.5 rounded-md border border-palm-gold/10 inline-block mt-1">
                          {review.eventType}
                        </span>
                      </div>
                      
                      {/* 5-Star Indicator */}
                      <div className="flex text-amber-400">
                        {[...Array(review.rating)].map((_, i) => (
                          <MdStar key={i} className="w-5 h-5" />
                        ))}
                      </div>
                    </div>

                    {/* Review text */}
                    <p className="text-sm text-palm-dark/80 leading-relaxed font-light italic mb-8">
                      "{review.text}"
                    </p>
                  </div>

                  {/* Footer: Date & Google Icon */}
                  <div className="flex justify-between items-center text-xs text-palm-dark/50 pt-4 border-t border-palm-gold/10">
                    <span>Reviewed: {review.date}</span>
                    <span className="font-semibold text-[10px] tracking-widest uppercase text-palm-orange flex items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-palm-green mr-1.5"></span>
                      Verified Google Review
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
};
