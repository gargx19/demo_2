import { motion } from "framer-motion";
import AnimatedBackground from "./AnimatedBackground";

export default function PageHero({ eyebrow, title, description, children }) {
  return (
    <section className="relative overflow-hidden px-4 pt-32 sm:px-6 lg:px-8">
      <AnimatedBackground subtle />
      <div className="mx-auto max-w-7xl pb-16 pt-10 sm:pb-20">
        <motion.div
          className="max-w-4xl"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="hero-title text-balance">{title}</h1>
          {description && <p className="mt-6 max-w-3xl text-lg leading-8 text-white/72">{description}</p>}
        </motion.div>
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
