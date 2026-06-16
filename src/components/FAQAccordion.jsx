import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function FAQAccordion({ items }) {
  const [open, setOpen] = useState(0);

  if (!items.length) {
    return (
      <div className="mx-auto max-w-3xl rounded-lg border border-white/10 bg-white/[0.055] p-8 text-center text-white/66">
        No FAQs matched your search. Try a different keyword or contact a demo 2 counselor.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      {items.map((item, index) => {
        const isOpen = open === index;

        return (
          <div key={item.question} className="premium-card overflow-hidden">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-aqua sm:px-6"
              onClick={() => setOpen(isOpen ? -1 : index)}
              aria-expanded={isOpen}
            >
              {item.question}
              <ChevronDown className={`shrink-0 transition-transform ${isOpen ? "rotate-180 text-aqua" : ""}`} />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="px-5 pb-5 text-sm leading-7 text-white/66 sm:px-6">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
