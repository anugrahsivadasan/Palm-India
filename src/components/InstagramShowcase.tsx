import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaHeart, FaComment } from 'react-icons/fa';
import { instagramImages, CONTACT_LINKS } from '../data/dummyData';

export const InstagramShowcase: React.FC = () => {
  return (
    <section className="py-24 bg-palm-cream/30 overflow-hidden border-t border-palm-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-palm-orange font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm mb-2"
          >
            Social Stream
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-palm-dark"
          >
            Follow Our Culinary Journey
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[2px] bg-palm-green mx-auto my-4"
          />
          <p className="text-sm text-palm-dark/70 font-light">
            Stay updated with our latest catering event setups, kitchen highlights, and special menu announcements on Instagram.
          </p>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {instagramImages.map((img) => (
            <a
              key={img.id}
              href={CONTACT_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-square rounded-2xl overflow-hidden group block shadow-sm"
            >
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              {/* Instagram Hover Overlay */}
              <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4 text-white z-10">
                <div className="flex items-center space-x-1">
                  <FaHeart className="w-4 h-4 text-palm-orange" />
                  <span className="text-xs font-semibold">120</span>
                </div>
                <div className="flex items-center space-x-1">
                  <FaComment className="w-4 h-4" />
                  <span className="text-xs font-semibold">12</span>
                </div>
              </div>
              
              {/* Icon Indicator (Top Right) */}
              <div className="absolute top-3 right-3 bg-white/80 p-1.5 rounded-full text-palm-dark group-hover:opacity-0 transition-opacity duration-300 z-0">
                <FaInstagram className="w-3.5 h-3.5" />
              </div>
            </a>
          ))}
        </div>

        {/* Follow CTA Button */}
        <div className="text-center">
          <a
            href={CONTACT_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-8 py-3.5 bg-white border border-palm-gold/30 hover:border-palm-orange text-palm-dark font-semibold text-sm uppercase tracking-wider rounded-full hover:bg-palm-orange hover:text-white hover:shadow-lg transition-all duration-300"
          >
            <FaInstagram className="w-4 h-4 text-[#E1306C] group-hover:text-white" />
            <span>@palmindia_catering</span>
          </a>
        </div>

      </div>
    </section>
  );
};
