import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import CTASection from "../components/CTASection";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { galleryItems } from "../data/siteData";
import { usePageMeta } from "../lib/usePageMeta";

const categories = ["All", "Classrooms", "Events", "Awards", "Seminars", "Student Activities"];

export default function Gallery() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(null);

  usePageMeta(
    "Gallery | demo 2 Campus Moments",
    "Explore demo 2 gallery placeholders for classrooms, events, awards, seminars, and student activities.",
  );

  const items = useMemo(() => galleryItems.filter((item) => active === "All" || item.category === active), [active]);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A Premium Learning Atmosphere"
        description="Explore demo 2 classroom moments, events, awards, seminars, and student activities through polished placeholder visuals."
      />

      <section className="section-pad">
        <SectionHeading
          eyebrow="Campus Gallery"
          title="Moments from demo 2"
          description="These modern placeholders can be replaced with real campus photography when available."
        />
        <div className="mx-auto mb-8 flex max-w-7xl flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => setActive(category)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                active === category
                  ? "border-aqua/35 bg-aqua/15 text-aqua"
                  : "border-white/10 bg-white/[0.055] text-white/62 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <motion.button
              type="button"
              key={item.title}
              className="group premium-card overflow-hidden text-left"
              onClick={() => setSelected(item)}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
            >
              <div className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${item.tone}`}>
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.24),transparent_32%,rgba(0,0,0,.2))] transition duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 grid place-items-center">
                  <div className="rounded-3xl border border-white/22 bg-white/12 px-6 py-4 text-center text-white backdrop-blur-xl">
                    <p className="text-lg font-black">{item.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/72">{item.category}</p>
                  </div>
                </div>
                <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-xl">
                  <Maximize2 size={18} />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/84 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.title} gallery preview`}
          >
            <motion.div
              className="relative w-full max-w-4xl overflow-hidden rounded-[28px] border border-white/14 bg-night"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button type="button" className="absolute right-4 top-4 z-10 icon-btn" onClick={() => setSelected(null)} aria-label="Close gallery modal">
                <X size={20} />
              </button>
              <div className={`relative aspect-video bg-gradient-to-br ${selected.tone}`}>
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.24),transparent_32%,rgba(0,0,0,.22))]" />
                <div className="absolute inset-0 grid place-items-center text-center">
                  <div>
                    <h2 className="text-4xl font-black text-white">{selected.title}</h2>
                    <p className="mt-3 text-sm uppercase tracking-[0.26em] text-white/72">{selected.category}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CTASection title="Visit demo 2 or Book a Demo Class" description="See the learning environment, meet a counselor, and explore the right program for your goals." />
    </>
  );
}
