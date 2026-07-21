import { motion } from "framer-motion";
import React from "react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import logo from "../assets/logo.png";
import { CONTACT_LINKS, heroSlides } from "../data/dummyData";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface HeroSliderProps {
  setActivePage: (page: "home" | "menu" | "combo") => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ setActivePage }) => {
  const handleCtaClick = (link: string) => {
    if (link === "menu") {
      setActivePage("menu");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (link === "whatsapp") {
      window.open(CONTACT_LINKS.whatsapp, "_blank", "noopener,noreferrer");
    } else if (link === "signature") {
      const el = document.getElementById("signature-section");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-palm-dark">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
        }}
        loop={true}
        speed={1200}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        navigation={true}
        className="w-full h-full"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id} className="relative w-full h-full">
            {/* Background Image Zoom Animation */}
            <div className="absolute inset-0 w-full h-full overflow-hidden">
              <motion.div
                initial={{ scale: 1.15 }}
                animate={{ scale: 1.0 }}
                transition={{ duration: 7, ease: "easeOut" }}
                className="w-full h-full"
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              {/* Luxury Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-palm-dark/75 via-palm-dark/45 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-palm-dark/60 via-transparent to-palm-dark/30" />
            </div>

            {/* Slide Content */}
            <div className="absolute inset-0 flex items-center justify-start z-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-2xl text-white">
                  {/* Small gold prefix */}
                  {/* <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="text-palm-orange font-semibold uppercase tracking-[0.25em] text-xs sm:text-sm mb-3 sm:mb-4"
                  >
                    Welcome to Palm India
                  </motion.p> */}

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="inline-flex items-center bg-white/5rounded-2xl px-5 py-3 shadow-2xl mb-6"
                  >
                    <img
                      src={logo}
                      alt="Palm India"
                      className="h-40 w-auto object-contain"
                    />
                  </motion.div>

                  {/* Main Title */}
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-wide mb-4 sm:mb-6"
                  >
                    {slide.title}
                  </motion.h1>

                  {/* Subtitle */}
                  <motion.p
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                    className="text-base sm:text-lg md:text-xl text-palm-cream/90 leading-relaxed font-light mb-8 sm:mb-10 max-w-xl"
                  >
                    {slide.subtitle}
                  </motion.p>

                  {/* CTAs */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.8 }}
                    className="flex flex-wrap gap-4"
                  >
                    <button
                      onClick={() => handleCtaClick(slide.primaryCtaLink)}
                      className="px-8 py-3.5 bg-palm-orange text-white text-sm font-semibold uppercase tracking-wider rounded-full shadow-lg hover:bg-orange-600 hover:-translate-y-[1px] transition-all duration-200"
                    >
                      {slide.primaryCtaText}
                    </button>
                    <button
                      onClick={() => handleCtaClick(slide.secondaryCtaLink)}
                      className="px-8 py-3.5 bg-transparent border-2 border-white text-white text-sm font-semibold uppercase tracking-wider rounded-full hover:bg-white hover:text-palm-dark hover:-translate-y-[1px] transition-all duration-200"
                    >
                      {slide.secondaryCtaText}
                    </button>
                  </motion.div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Floating subtle overlay tag for luxury hospitality vibe */}
      <div className="absolute bottom-6 right-8 z-20 hidden md:block select-none pointer-events-none">
        <p className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-medium">
          Palm India &copy; Traditional Kerala Hospitality
        </p>
      </div>
    </div>
  );
};
