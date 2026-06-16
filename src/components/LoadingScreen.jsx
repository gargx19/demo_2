import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
    >
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {Array.from({ length: 16 }).map((_, index) => (
          <motion.span
            key={index}
            className="absolute h-1.5 w-1.5 rounded-full bg-aqua/55 shadow-glow"
            style={{ left: `${(index * 31) % 100}%`, top: `${(index * 47) % 100}%` }}
            animate={{ y: [0, -32, 0], opacity: [0.25, 0.8, 0.25] }}
            transition={{ duration: 4 + (index % 4), repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>
      <motion.div className="relative text-center" initial={{ scale: 0.94 }} animate={{ scale: 1 }} transition={{ duration: 0.6 }}>
        <motion.div
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-aqua/30 bg-aqua/10 text-aqua shadow-glow"
          animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <GraduationCap size={36} />
        </motion.div>
        <h1 className="mt-6 text-4xl font-black text-white">demo 2</h1>
        <p className="mt-3 text-sm font-semibold text-white/58">Preparing your learning experience...</p>
        <div className="mt-5 h-1.5 w-56 overflow-hidden rounded-full bg-white/10">
          <motion.span
            className="block h-full rounded-full bg-gradient-to-r from-aqua via-aureate to-coral"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
