import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import logo from "../assets/logo.png";
import logoblk from "../assets/logoblk.png";
import { CONTACT_LINKS } from "../data/dummyData";

type MenuView = "regular" | "snacks" | "catering" | "premium" | "combo";

interface NavbarProps {
  activePage: "home" | "menu" | "combo";
  activeMenuView: MenuView;
  setActivePage: (page: "home" | "menu" | "combo", view?: MenuView) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  activeMenuView,
  setActivePage,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scroll for solid background trigger
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (
    page: "home" | "menu" | "combo",
    view: MenuView = "regular",
  ) => {
    setActivePage(page, view);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: "Home", value: "home" as const },
    { name: "Snacks", value: "menu-snacks" as const },
    { name: "Regular Menu", value: "menu-regular" as const },
    { name: "Combo Menu", value: "combo" as const },
    { name: "Catering", value: "menu-catering" as const },
    { name: "Premium Catering", value: "menu-premium" as const },
    { name: "Contact", value: "contact" as const },
  ];

  const isHomePage = activePage === "home";
  const logoSrc = isHomePage ? (isScrolled ? logoblk : logo) : logoblk;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "shadow-md py-3 bg-white/90" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <div
            onClick={() => handleNavClick("home")}
            className="flex items-center space-x-2 cursor-pointer group select-none"
          >
            {/* Custom SVG Palm Leaf Logo using Brand Colors */}
            <div className="flex items-center gap-3">
              <img
                src={logoSrc}
                alt="Palm India"
                className="h-16 w-auto object-contain transition-all duration-300"
              />
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => {
              const [page, view] =
                link.value === "combo"
                  ? (["combo", undefined] as [
                      "home" | "menu" | "combo",
                      MenuView?,
                    ])
                  : (link.value.split("-") as [
                      "home" | "menu" | "combo",
                      MenuView?,
                    ]);
              const isActive =
                (page === "home" && activePage === "home") ||
                (page === "combo" && activePage === "combo") ||
                (page === "menu" &&
                  activePage === "menu" &&
                  (view || "regular") === activeMenuView);

              return (
                <button
                  key={link.value}
                  onClick={() => {
                    if (link.value === "contact") {
                      window.location.href = "#footer";
                      return;
                    }
                    if (link.value === "combo") {
                      setActivePage("combo");
                      setIsOpen(false);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                      window.location.hash = "combo-menu";
                      return;
                    }
                    handleNavClick(page, (view || "regular") as MenuView);
                  }}
                  className={`relative py-2 text-sm font-semibold tracking-wider uppercase transition-colors duration-300 ${
                    isActive
                      ? "text-palm-orange"
                      : "text-palm-dark/80 hover:text-palm-green"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-palm-orange"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Call To Action Buttons (Desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href={CONTACT_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-palm-dark/80 hover:text-[#E1306C] hover:bg-white rounded-full shadow-sm border border-transparent hover:border-palm-gold/20 transition-all duration-300"
              aria-label="Follow us on Instagram"
            >
              <FaInstagram className="w-5 h-5" />
            </a>
            <a
              href={CONTACT_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-5 py-2.5 bg-palm-green text-white text-sm font-semibold uppercase tracking-wider rounded-full shadow-md hover:bg-[#4d823e] hover:-translate-y-[1px] active:translate-y-[0px] transition-all duration-200"
            >
              <FaWhatsapp className="w-4 h-4" />
              <span>Book Catering</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-palm-dark hover:text-palm-orange transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? (
                <HiX className="w-7 h-7" />
              ) : (
                <HiMenuAlt3 className="w-7 h-7" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
              className="fixed right-0 top-0 h-full w-[280px] bg-white z-50 shadow-2xl flex flex-col p-6"
            >
              <div className="flex justify-between items-center mb-10">
                <span className="font-serif text-xl font-bold text-palm-dark">
                  Palm{" "}
                  <span className="text-palm-green font-sans font-light">
                    India
                  </span>
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 text-palm-dark hover:text-palm-orange"
                >
                  <HiX className="w-6 h-6" />
                </button>
              </div>

              {/* Mobile Links */}
              <div className="flex flex-col space-y-6 flex-grow ">
                {navLinks.map((link) => (
                  <button
                    key={link.value}
                    onClick={() => {
                      if (link.value === "contact") {
                        window.location.href = "#footer";
                        setIsOpen(false);
                        return;
                      }
                      if (link.value === "combo") {
                        setActivePage("combo");
                        setIsOpen(false);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                        window.location.hash = "combo-menu";
                        return;
                      }
                      const [page, view] = link.value.split("-") as [
                        "home" | "menu",
                        MenuView?,
                      ];
                      handleNavClick(page, (view || "regular") as MenuView);
                    }}
                    className={`text-left text-lg font-medium tracking-wide pb-2 border-b border-palm-gold/10 ${
                      activePage === "menu" &&
                      link.value !== "home" &&
                      activeMenuView === (link.value.split("-")[1] || "regular")
                        ? "text-palm-orange font-semibold"
                        : "text-palm-dark"
                    }`}
                  >
                    {link.name}
                  </button>
                ))}
              </div>

              {/* Mobile CTA */}
              <div className="flex flex-col space-y-4 mt-auto">
                <a
                  href={CONTACT_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 w-full py-3 border border-palm-gold/30 text-palm-dark font-medium rounded-full hover:bg-palm-cream transition-colors"
                >
                  <FaInstagram className="w-5 h-5 text-[#E1306C]" />
                  <span>Instagram Feed</span>
                </a>
                <a
                  href={CONTACT_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 w-full py-3 bg-palm-green text-white font-semibold rounded-full shadow-lg hover:bg-[#4d823e] transition-colors"
                >
                  <FaWhatsapp className="w-5 h-5" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};
