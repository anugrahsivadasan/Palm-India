import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { CONTACT_LINKS } from '../data/dummyData';

export const FinalCTA: React.FC = () => {
  const sectionBg =
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000&auto=format&fit=crop";

  const cardBg =
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2000&auto=format&fit=crop";

  return (
    <section
      className="relative py-24 overflow-hidden bg-fixed bg-cover bg-center"
      style={{
        backgroundImage: `url(${sectionBg})`,
      }}
    >
      {/* Section Dark Overlay */}
      <div className="absolute inset-0 bg-black/65 z-0" />

      {/* Luxury Gold Tint */}
      <div className="absolute inset-0 bg-gradient-to-r from-palm-gold/10 via-transparent to-palm-gold/10 z-0" />

      {/* Decorative side graphics */}
      <div className="absolute top-1/2 -left-64 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-palm-accent/20 blur-3xl pointer-events-none z-0" />
      <div className="absolute top-1/2 -right-64 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-palm-green/10 blur-3xl pointer-events-none z-0" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center">

        <div className="relative overflow-hidden border border-white/10 p-8 sm:p-16 rounded-3xl shadow-2xl backdrop-blur-md">

          {/* Card Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            // style={{
            //   backgroundImage: `url(${cardBg})`,
            // }}
          />

          {/* Card Dark Overlay */}

          {/* Premium Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-palm-gold/10 via-transparent to-palm-green/10" />

          {/* Content */}
          <div className="relative z-10">

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-palm-gold font-semibold uppercase tracking-[0.25em] text-xs sm:text-sm mb-4"
            >
              Create Memories
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6"
            >
              Planning Your Next Event?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base md:text-lg text-white/75 font-light leading-relaxed mb-10 max-w-xl mx-auto"
            >
              Let us bring authentic Kerala flavors and premium live-station
              catering experiences to your celebration. We customize menus for
              any gathering.
            </motion.p>

            {/* Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center items-center gap-4"
            >
              <a
                href={CONTACT_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 bg-palm-green text-white font-semibold uppercase tracking-wider text-sm rounded-full shadow-lg hover:bg-[#4d823e] hover:-translate-y-[1px] transition-all duration-200"
              >
                <FaWhatsapp className="w-5 h-5" />
                <span>WhatsApp Inquiry</span>
              </a>

              <a
                href={CONTACT_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold uppercase tracking-wider text-sm rounded-full hover:bg-white hover:text-palm-dark hover:-translate-y-[1px] transition-all duration-200"
              >
                <FaInstagram className="w-5 h-5" />
                <span>Follow on Instagram</span>
              </a>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
};