import { motion } from "framer-motion";
import { BookOpenCheck, Headphones, MousePointerClick, Rocket } from "lucide-react";
import { admissionSteps } from "../data/siteData";
import { fadeUp, staggerContainer } from "../lib/animations";

const icons = [MousePointerClick, Headphones, BookOpenCheck, Rocket];
const copy = [
  "Share basic student details and learning goals.",
  "Speak with a demo 2 counselor for a clear plan.",
  "Choose the best course, timing, and learning mode.",
  "Begin classes with tests, mentorship, and doubt support.",
];

export default function AdmissionTimeline() {
  return (
    <motion.div
      className="relative mx-auto grid max-w-7xl gap-5 md:grid-cols-4"
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, margin: "-80px" }}
    >
      <motion.div
        className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-gradient-to-r from-aqua via-aureate to-coral md:block"
        initial={{ scaleX: 0, transformOrigin: "left" }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      />
      {admissionSteps.map((step, index) => {
        const Icon = icons[index];
        return (
          <motion.article key={step} className="premium-card p-6 text-center" variants={fadeUp}>
            <motion.div
              className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-lg border border-aqua/25 bg-aqua/10 text-aqua shadow-glow"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4 + index * 0.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Icon size={25} />
            </motion.div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-aureate">Step {index + 1}</p>
            <h3 className="mt-3 text-lg font-semibold text-white">{step}</h3>
            <p className="mt-3 text-sm leading-6 text-white/62">{copy[index]}</p>
          </motion.article>
        );
      })}
    </motion.div>
  );
}
