import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaWhatsapp } from 'react-icons/fa';
import { cateringServices, CONTACT_LINKS } from '../data/dummyData';

interface CateringServicesProps {
  setActivePage: (page: 'home' | 'menu' | 'combo') => void;
}

export const CateringServices: React.FC<CateringServicesProps> = ({ setActivePage }) => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 60,
        damping: 15,
      },
    },
  };

  const handleInquireClick = () => {
    window.open(CONTACT_LINKS.whatsapp, '_blank', 'noopener,noreferrer');
  };

  const handleViewCateringTabs = () => {
    setActivePage('menu');
    // We want to scroll to the top of the menu page where tabs are
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-palm-green font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm mb-2"
          >
            Elevate Your Events
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-palm-dark"
          >
            Specialized Catering Services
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
            We don't believe in a one-size-fits-all approach. Choose from our distinct catering models designed to align perfectly with your event size, style, and budget.
          </motion.p>
        </div>

        {/* Catering Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {cateringServices.map((service, index) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className="bg-palm-cream/40 border border-palm-gold/15 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full group"
            >
              {/* Image Banner */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-palm-dark/75 via-palm-dark/20 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-palm-orange bg-white px-2.5 py-1 rounded-md mb-2 inline-block">
                    Option 0{index + 1}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white font-serif">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow">
                {/* Tagline */}
                <p className="text-sm font-semibold text-palm-green uppercase tracking-wide mb-3">
                  {service.tagline}
                </p>

                {/* Description */}
                <p className="text-sm sm:text-base text-palm-dark/75 font-light leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features Checklist */}
                <ul className="space-y-3 mb-8 flex-grow">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start text-xs sm:text-sm text-palm-dark/80">
                      <FaCheckCircle className="w-4 h-4 text-palm-green mr-2.5 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Actions */}
                <div className="pt-6 border-t border-palm-gold/10 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleInquireClick}
                    className="flex-1 flex items-center justify-center space-x-2 px-5 py-3 bg-palm-green text-white text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-full hover:bg-[#4d823e] transition-colors"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    <span>WhatsApp Inquiry</span>
                  </button>
                  <button
                    onClick={handleViewCateringTabs}
                    className="flex-1 px-5 py-3 border border-palm-gold/30 text-palm-dark hover:border-palm-orange hover:bg-palm-orange hover:text-white text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-full transition-all duration-300"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
