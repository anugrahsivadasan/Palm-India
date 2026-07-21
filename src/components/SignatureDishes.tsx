import React from 'react';
import { motion } from 'framer-motion';
import { signatureDishes } from '../data/dummyData';
import img1 from "../assets/img1.jpeg"
import logo from "../assets/logoblk.png"

interface SignatureDishesProps {
  setActivePage: (page: 'home' | 'menu' | 'combo') => void;
}

/* ─── Shared animation variants ─── */
const fadeUp = (delay = 0, duration = 0.75) => ({
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration, delay, ease: [0.16, 1, 0.3, 1] } },
});

const fadeIn = (delay = 0) => ({
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7, delay } },
});

const imageReveal = {
  hidden:  { opacity: 0, scale: 1.1 },
  visible: { opacity: 1, scale: 1, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } },
};

const staggerContainer = (stagger = 0.1, delayChildren = 0) => ({
  hidden:  {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});

export const SignatureDishes: React.FC<SignatureDishesProps> = ({ setActivePage }) => {
  const featured  = signatureDishes[0];
  const remaining = signatureDishes.slice(1);

  return (
    <section
      id="signature-section"
      className="relative overflow-hidden py-0 md:py-28 "
      style={{ backgroundColor: '#F8F5F0' }}
    >

      {/* ── Very subtle warm ambient glow ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 70% 50% at 10% 30%, rgba(197,168,128,0.07) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 90% 80%, rgba(197,132,40,0.05) 0%, transparent 55%)
          `,
        }}
      />

      {/* ── Thin horizontal rule top decoration ── */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-palm-gold/25 to-transparent" />

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-14 xl:px-16">

        {/* ══════════════════════════════════════════
            HEADER — centered layout
        ══════════════════════════════════════════ */}
      {/* ==========================================
    EDITORIAL LUXURY HEADER
========================================== */}
<div className="max-w-7xl mx-auto mb-20 md:mb-28">

  <div className="flex items-center gap-6 my-2 mb-6">
  <span className="flex-1 h-[1px] bg-palm-gold/30" />
<motion.div
  initial={{ opacity: 0, scale: 0.85 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 1 }}
  animate={{
    y: [0, -6, 0],
  }}
  style={{ willChange: "transform" }}
>
  <img
    src={logo}
    alt="Palm India"
    className="h-40 object-contain"
  />
</motion.div>

  <span className="flex-1 h-[1px] bg-palm-gold/30" />
</div>

  <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-20 items-start">

    {/* LEFT SIDE */}
    <div>

      {/* Label */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-4 mb-8"
      >
        <span className="w-12 h-[1px] bg-palm-gold" />
        <span className="uppercase tracking-[0.35em] text-[11px] text-palm-gold font-medium">
          Texas Finest Indian Cuisine
        </span>
      </motion.div>

      {/* Main Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="leading-[0.95]"
        style={{
          fontFamily: '"Cormorant Garamond", serif',
          fontWeight: 300,
          fontSize: 'clamp(3rem, 7vw, 7rem)',
          letterSpacing: '-0.04em',
        }}
      >
        Discover
        <br />

        <span className='text-palm-green'
          // style={{
          //   background:
          //     'linear-gradient(135deg,#92650A 0%,#C9922A 25%,#F5D060 50%,#C9922A 75%,#92650A 100%)',
          //   WebkitBackgroundClip: 'text',
          //   WebkitTextFillColor: 'transparent',
          //   fontStyle: 'italic',
          //   fontWeight: 700,
          // }}
        >
          Signature Flavors
        </span>

        <br />

        of Texas
      </motion.h2>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mt-10 max-w-xl text-palm-dark/65 text-[15px] leading-8"
      >
        From traditional Kerala delicacies to elevated Indian dining,
        Palm India brings together heritage recipes, premium ingredients,
        and authentic hospitality in the heart of Texas.
      </motion.p>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-10"
      >
        <button
          onClick={() => {
            setActivePage('menu');
            window.scrollTo({
              top: 0,
              behavior: 'smooth',
            });
          }}
          className="group inline-flex items-center gap-4 border border-palm-dark/20 px-8 py-4 uppercase tracking-[0.2em] text-[11px] hover:border-palm-gold transition-all duration-500"
        >
          Explore Menu

          <span className="group-hover:translate-x-1 transition-transform duration-300">
            →
          </span>
        </button>
      </motion.div>
    </div>

    {/* RIGHT SIDE IMAGES */}
  {/* RIGHT SIDE PREMIUM IMAGE COMPOSITION */}
<motion.div
  initial={{ opacity: 0, x: 40 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.9 }}
  className="relative h-[600px]"
>

  {/* Main Image */}
  <div className="absolute inset-0 overflow-hidden rounded-[36px] shadow-[0_25px_80px_rgba(0,0,0,0.12)]">
    <img
      src={signatureDishes[0]?.image}
      alt=""
      className="w-full h-full object-cover hover:scale-105 transition duration-1000"
    />

    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
  </div>

  {/* Floating Image */}
  <div className="absolute -bottom-10 -left-10 w-[220px] h-[280px] overflow-hidden rounded-[28px] border-[8px] border-white shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
    <img
      src={signatureDishes[1]?.image}
      alt=""
      className="w-full h-full object-cover"
    />
  </div>

  {/* Floating Badge */}
  <div className="absolute top-8 right-8 bg-white/95 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl">
    <div className="text-palm-gold text-2xl font-bold">
      50+
    </div>

    <div className="text-[11px] uppercase tracking-[0.2em] text-palm-dark/60">
      Signature Dishes
    </div>
  </div>

</motion.div>

  </div>

</div>
        {/* ══════════════════════════════════════════
            FEATURED DISH — full-bleed horizontal
        ══════════════════════════════════════════ */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer(0.08)}
          className="mb-5"
        >
<div className="group grid grid-cols-1 lg:grid-cols-[48%_52%] items-center">            {/* ── Image panel (left) ── */}
<div className="relative min-h-[320px] lg:min-h-full overflow-hidden">              <motion.img
                variants={imageReveal}
                src={img1}
                alt={featured.title}
                  style={{ objectPosition: "center 15%" }}

                className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-[900ms] ease-out"
              />
              {/* Category badge */}
              <motion.span
                variants={fadeIn(0.4)}
                className="absolute top-5 left-5 z-10 px-3.5 py-1.5 bg-white/92 backdrop-blur-sm text-palm-green font-semibold text-[10.5px] uppercase tracking-wider rounded-full shadow-sm"
              >
                {featured.category}
              </motion.span>

            </div>

            {/* ── Text panel (right) ── */}
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:p-14 xl:p-16">

  <div>

    {/* Eyebrow */}
    <motion.div
      variants={fadeUp(0.2)}
      className="flex items-center gap-2.5 mb-6"
    >
      <span className="w-6 h-[1.5px] bg-palm-gold" />

      <span
        className="text-palm-gold uppercase tracking-[0.28em] text-[10.5px]"
        style={{
          fontFamily: 'var(--font-sans, sans-serif)',
          fontWeight: 500,
        }}
      >
        Palm India Experience
      </span>
    </motion.div>

    {/* Heading */}
    <motion.h3
      variants={fadeUp(0.3)}
      className="text-palm-dark leading-[1.05] mb-8 "
      style={{
        fontFamily: '"Cormorant Garamond", serif',
        fontWeight: 600,
        fontSize: 'clamp(2rem, 3.5vw, 3.4rem)',
        letterSpacing: '-0.03em',
      }}
    >
      Authentic Flavors,
      <br />
      Exceptional Hospitality
    </motion.h3>

    {/* Description */}
    <motion.p
      variants={fadeIn(0.4)}
      className="text-palm-dark/60 text-[15px] leading-[1.9] md:mb-10 mb-0 max-w-lg"
    >
      At Palm India, dining is more than a meal. From carefully
      selected ingredients and traditional recipes to warm
      hospitality and elegant presentation, every detail is crafted
      to create a memorable experience inspired by the rich culinary
      heritage of India.
    </motion.p>

    {/* Premium Features */}
    <motion.div
      variants={fadeUp(0.5)}
      className="hidden md:grid grid-cols-2 gap-x-10 gap-y-6"
    >
      <div>
        <h4 className="text-palm-gold text-2xl font-semibold mb-1">
          15+
        </h4>
        <p className="text-palm-dark/60 text-sm uppercase tracking-wider">
          Years Experience
        </p>
      </div>

      <div>
        <h4 className="text-palm-gold text-2xl font-semibold mb-1">
          50+
        </h4>
        <p className="text-palm-dark/60 text-sm uppercase tracking-wider">
          Signature Dishes
        </p>
      </div>

      <div>
        <h4 className="text-palm-gold text-2xl font-semibold mb-1">
          100%
        </h4>
        <p className="text-palm-dark/60 text-sm uppercase tracking-wider">
          Authentic Recipes
        </p>
      </div>

      <div>
        <h4 className="text-palm-gold text-2xl font-semibold mb-1">
          Texas
        </h4>
        <p className="text-palm-dark/60 text-sm uppercase tracking-wider">
          Finest Indian Dining
        </p>
      </div>
    </motion.div>
  </div>

  {/* Footer */}
  <motion.div
    variants={fadeIn(0.6)}
  className="hidden md:flex mt-10 pt-6 border-t border-palm-gold/12 items-center justify-between"
  >
    <span className="text-[10.5px] font-semibold text-palm-gold uppercase tracking-wider">
      Authentic Indian Heritage
    </span>

    <span className="text-[10.5px] font-semibold text-palm-green uppercase tracking-wider">
      Crafted With Passion
    </span>
  </motion.div>

</div>
          </div>
        </motion.div>

        {/* ══════════════════════════════════════════
            REMAINING DISHES — image-forward grid
            Fixed JSX: each map() returns exactly one
            <motion.div> with one child <div> inside
        ══════════════════════════════════════════ 
        
        */}
       

        {/* ══════════════════════════════════════════
            CTA
        ══════════════════════════════════════════ */}
        {/* <div className="text-center mt-16 md:mt-20">
          <motion.button
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => {
              setActivePage('menu');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group relative inline-flex items-center gap-3.5 px-10 py-4 overflow-hidden rounded-full border border-palm-dark/12 transition-all duration-500 hover:border-palm-gold hover:text-palm-gold"
          >
           
            <span className="absolute inset-0 bg-palm-gold/[0.06] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 rounded-full" />

            <span
              className="relative z-10 text-palm-dark/75 group-hover:text-palm-gold text-[12.5px] uppercase tracking-[0.22em] transition-colors duration-300"
              style={{ fontFamily: 'var(--font-sans, sans-serif)', fontWeight: 500 }}
            >
              Explore Full Menu
            </span>

            <svg
              className="relative z-10 w-4 h-4 text-palm-dark/50 group-hover:text-palm-gold group-hover:translate-x-1 transition-all duration-300"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
            </svg>
          </motion.button> 
        </div> */}

      </div>

      {/* ── Thin bottom rule ── */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-palm-gold/20 to-transparent" />

    </section>
  );
};