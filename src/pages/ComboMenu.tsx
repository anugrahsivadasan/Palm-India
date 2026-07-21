import { motion } from "framer-motion";
import { CONTACT_LINKS, comboMenuData } from "../data/dummyData";

export const ComboMenu = () => {
  return (
    <div className="min-h-screen bg-[#F8F5F0] pb-16 pt-[100px]">
      <div className="relative z-0 mb-12 h-64 sm:h-80 lg:h-96">
        <img
          src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=80"
          alt="Combo menu"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex items-end justify-start p-6 sm:p-8 lg:p-12">
          <div>
            <div className="mb-4 flex items-center gap-4">
              <div className="h-16 w-1 bg-[#FF8739]" />
              <h1
                className="text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl"
                style={{ fontFamily: "Cormorant Garamond, serif" }}
              >
                Combo Menu
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-[95%] max-w-[1400px]">
        <section className="grid items-center gap-6 rounded-[32px] bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.06)] sm:p-8 lg:grid-cols-[0.45fr_0.55fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#6B6B6B]">
              Signature Combos
            </p>
            <h2
              className="mt-3 text-4xl font-semibold text-palm-dark"
              style={{ fontFamily: "Cormorant Garamond, serif" }}
            >
              Flexible, shareable menus crafted for every gathering.
            </h2>
            <p className="mt-4 text-sm leading-7 text-palm-dark/70">
              From relaxed family dinners to polished event spreads, each combo
              is curated to feel complete, balanced, and easy to enjoy.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={CONTACT_LINKS.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-palm-green px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4d823e]"
              >
                Order a Combo
              </a>
              <a
                href="#footer"
                className="rounded-full border border-[#E1C790] bg-[#FFF8E8] px-6 py-3 text-sm font-semibold text-palm-dark transition-colors hover:bg-[#fdf0d4]"
              >
                Talk to Our Team
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-[rgba(200,154,61,0.18)]">
            <img
              src={comboMenuData[0]?.featuredImage}
              alt="Combo spread"
              className="h-80 w-full object-cover"
            />
          </div>
        </section>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {comboMenuData.map((section, index) => (
            <motion.article
              key={section.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -6 }}
              className="overflow-hidden rounded-[28px] border border-[rgba(200,154,61,0.18)] bg-white shadow-[0_18px_45px_rgba(15,23,42,0.06)] transition-transform duration-300"
            >
              <img
                src={section.featuredImage}
                alt={section.title}
                className="h-64 w-full object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between gap-4">
                  <h3
                    className="text-2xl font-semibold text-palm-dark"
                    style={{ fontFamily: "Cormorant Garamond, serif" }}
                  >
                    {section.title}
                  </h3>
                  <span className="rounded-full bg-[#FFF8E8] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#6B6B6B]">
                    {section.badge}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-palm-dark/70">
                  {section.description}
                </p>

                <div className="mt-5 space-y-3">
                  {section.items.slice(0, 2).map((item) => (
                    <div
                      key={item.id}
                      className="rounded-[18px] border border-[#EFE0B8] bg-[#FCFAF6] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-lg font-semibold text-palm-dark">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-sm leading-6 text-palm-dark/70">
                            {item.description}
                          </p>
                        </div>
                        <span className="whitespace-nowrap text-sm font-semibold text-palm-green">
                          {item.price}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};
