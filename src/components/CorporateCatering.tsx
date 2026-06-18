import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaCheckCircle, FaWhatsapp } from 'react-icons/fa';
import { corporateCatering, CONTACT_LINKS } from '../data/dummyData';

export const CorporateCatering: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position of the section to create a real parallax effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Map scroll value to background vertical shift
  const yBg = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  const handleCtaClick = () => {
    window.open(CONTACT_LINKS.whatsapp, '_blank', 'noopener,noreferrer');
  };

  return (
    <section 
      ref={containerRef}
      className="relative w-full overflow-hidden py-24 sm:py-32 bg-palm-accent text-white"
    >
      {/* Parallax Background Image */}
      <motion.div 
        style={{ y: yBg }}
        className="absolute inset-0 w-full h-[125%] -top-[12%] z-0"
      >
        <img 
          src={corporateCatering.image} 
          alt="Corporate event setup" 
          className="w-full h-full object-cover opacity-25"
        />
        {/* Luxury Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-palm-dark via-palm-dark/85 to-palm-dark/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-palm-dark via-transparent to-palm-dark/50" />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Content Left */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-palm-orange font-semibold uppercase tracking-[0.25em] text-xs sm:text-sm mb-3"
            >
              Professional Hospitality
            </motion.p>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6"
            >
              {corporateCatering.title}
            </motion.h2>

            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '80px' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-[2px] bg-palm-green my-5"
            />
            
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm sm:text-base md:text-lg text-palm-cream/80 font-light leading-relaxed mb-8"
            >
              {corporateCatering.description}
            </motion.p>

            {/* Checklist */}
            <motion.ul 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1 } }
              }}
              className="space-y-4 mb-10"
            >
              {corporateCatering.highlights.map((highlight, idx) => (
                <motion.li 
                  key={idx}
                  variants={{
                    hidden: { opacity: 0, x: -15 },
                    visible: { opacity: 1, x: 0 }
                  }}
                  className="flex items-start text-xs sm:text-sm text-palm-cream/95"
                >
                  <FaCheckCircle className="w-5 h-5 text-palm-orange mr-3 mt-0.5 flex-shrink-0" />
                  <span>{highlight}</span>
                </motion.li>
              ))}
            </motion.ul>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <button
                onClick={handleCtaClick}
                className="inline-flex items-center space-x-3 px-8 py-4 bg-palm-green text-white text-sm font-semibold uppercase tracking-wider rounded-full shadow-lg hover:bg-[#4d823e] hover:-translate-y-[1px] active:translate-y-[0px] transition-all duration-200"
              >
                <FaWhatsapp className="w-5 h-5" />
                <span>{corporateCatering.ctaText}</span>
              </button>
            </motion.div>
          </div>

          {/* Graphical Frame Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            {/* Visual background frame */}
            <div className="absolute inset-4 border border-palm-gold/30 rounded-2xl -rotate-2 scale-102 z-0" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-palm-gold/20 z-10 bg-palm-dark aspect-[4/3]">
              <img 
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80" 
                alt="Corporate banquet setup" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-palm-orange block mb-1">Elite Services</span>
                <p className="font-serif text-lg font-semibold">Tri-State Executive Catering Coverage</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
