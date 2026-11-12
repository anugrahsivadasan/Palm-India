import React from "react";
import { FaFacebookF, FaInstagram, FaPhoneAlt, FaYelp } from "react-icons/fa";
import logoblk from "../assets/logoblk.png";
import { CONTACT_LINKS } from "../data/dummyData";

interface FooterProps {
  setActivePage: (page: "home" | "menu" | "combo") => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage }) => {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (page: "home" | "menu") => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="footer"
      className="bg-white border-t border-palm-gold/20 pt-16 pb-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Bio */}
          <div className="md:col-span-1">
            <div className="flex items-center">
              <img
                src={logoblk}
                alt="Palm India"
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-palm-dark/70 leading-relaxed mb-6">
              Bringing the authentic, spice-rich culinary heritage of Kerala to
              celebrations across the USA. Specialize in live stations and
              bespoke catering.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4">
              <a
                href={CONTACT_LINKS.phone}
                className="w-9 h-9 flex items-center justify-center bg-palm-cream hover:bg-palm-green hover:text-white rounded-full text-palm-green transition-all duration-300"
                aria-label="Call Palm India"
              >
                <FaPhoneAlt className="w-5 h-5" />
              </a>
              <a
                href={CONTACT_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-palm-cream hover:bg-[#E1306C] hover:text-white rounded-full text-palm-dark transition-all duration-300"
                aria-label="Follow us on Instagram"
              >
                <FaInstagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center bg-palm-cream hover:bg-[#1877F2] hover:text-white rounded-full text-palm-dark/80 transition-all duration-300"
                aria-label="Like us on Facebook"
              >
                <FaFacebookF className="w-4.5 h-4.5" />
              </a>
              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center bg-palm-cream hover:bg-[#FF1A1A] hover:text-white rounded-full text-palm-dark/80 transition-all duration-300"
                aria-label="Review us on Yelp"
              >
                <FaYelp className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-palm-orange mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => handleLinkClick("home")}
                  className="text-sm text-palm-dark/80 hover:text-palm-green transition-colors"
                >
                  Home Showcase
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick("menu")}
                  className="text-sm text-palm-dark/80 hover:text-palm-green transition-colors"
                >
                  Our Regular Menu
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick("menu")}
                  className="text-sm text-palm-dark/80 hover:text-palm-green transition-colors"
                >
                  Live Catering Stations
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick("menu")}
                  className="text-sm text-palm-dark/80 hover:text-palm-green transition-colors"
                >
                  Premium Packages
                </button>
              </li>
            </ul>
          </div>

          {/* Catering Services Info */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-palm-orange mb-4">
              Catering Styles
            </h4>
            <ul className="space-y-3 text-sm text-palm-dark/80">
              <li className="flex flex-col">
                <span className="font-medium">Live Counters</span>
                <span className="text-xs text-palm-dark/60">
                  Sizzling Dosa & Lacy Appam stations
                </span>
              </li>
              <li className="flex flex-col">
                <span className="font-medium">Royal Sadhya Feast</span>
                <span className="text-xs text-palm-dark/60">
                  Ceremonial 24+ item leaf service
                </span>
              </li>
              <li className="flex flex-col">
                <span className="font-medium">Corporate Luncheons</span>
                <span className="text-xs text-palm-dark/60">
                  Conferences, meetings, and galas
                </span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-palm-orange mb-4">
              Get In Touch
            </h4>
            <ul className="space-y-3 text-sm text-palm-dark/80">
              <li>
                <span className="font-semibold text-palm-dark block">
                  Location Covered
                </span>
                New York, New Jersey, Connecticut & Pennsylvania (Tri-State
                Region, USA)
              </li>
              <li>
                <span className="font-semibold text-palm-dark block">
                  Catering Support
                </span>
                <a href={CONTACT_LINKS.phone} className="hover:text-palm-green">
                  +1 (555) 725-6677
                </a>
              </li>
              <li>
                <span className="font-semibold text-palm-dark block">
                  Email Address
                </span>
                events@palmindiacatering.com
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="border-t border-palm-gold/10 pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-palm-dark/60">
          <p>
            &copy; {currentYear} Palm India Catering. All Rights Reserved.
            Designed for Luxury Hospitality.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-palm-green">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-palm-green">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
