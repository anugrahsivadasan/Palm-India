import React from 'react';
import { motion } from 'framer-motion';
import { GiChiliPepper, GiChefToque } from 'react-icons/gi';
import { MdRestaurantMenu, MdOutlineDesignServices } from 'react-icons/md';
import { BiMapPin } from 'react-icons/bi';
import { whyChooseUs } from '../data/dummyData';

// Map icon strings to actual React Icon components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  GiChiliPepper: GiChiliPepper,
  GiChefToque: GiChefToque,
  MdRestaurantMenu: MdRestaurantMenu,
  MdOutlineDesignServices: MdOutlineDesignServices,
  BiMapPin: BiMapPin,
};

export const WhyChooseUs: React.FC = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 80,
        damping: 15,
      },
    },
  };

  return (
    <section className="py-24 bg-palm-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-palm-orange font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm mb-2"
          >
            The Palm India Standards
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-palm-dark"
          >
            Why Choose Our Catering
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[2px] bg-palm-green mx-auto my-5"
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm sm:text-base text-palm-dark/70 font-light"
          >
            With years of experience running large-scale events and a deep passion for preservation of traditional tastes, we strive for perfection in every detail.
          </motion.p>
        </div>

        {/* Feature Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {whyChooseUs.map((item) => {
            const IconComponent = iconMap[item.iconName] || MdRestaurantMenu;
            return (
              <motion.div
                key={item.id}
                variants={cardVariants}
                className="bg-white p-6 rounded-2xl border border-palm-gold/10 hover:border-palm-orange/30 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group"
              >
                {/* Icon Wrapper */}
                <div className="w-14 h-14 rounded-full bg-palm-accent/65 flex items-center justify-center text-palm-orange group-hover:bg-palm-orange group-hover:text-white transition-all duration-300 mb-5 shadow-inner">
                  <IconComponent className="w-7 h-7" />
                </div>

                {/* Title */}
                <h3 className="font-serif text-lg font-bold text-palm-dark group-hover:text-palm-orange transition-colors mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-palm-dark/70 leading-relaxed font-light">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};
