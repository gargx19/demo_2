import { motion } from "framer-motion";

const particles = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 53) % 100}%`,
  delay: (index % 7) * 0.35,
}));

export default function AnimatedBackground({ subtle = false }) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-luxury-radial" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(circle_at_center,black,transparent_78%)]" />
      <motion.div
        className="absolute left-[8%] top-[14%] h-44 w-44 rounded-full bg-aqua/15 blur-3xl"
        animate={{ y: [0, 26, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[12%] top-[8%] h-52 w-52 rounded-full bg-aureate/14 blur-3xl"
        animate={{ y: [0, -18, 0], x: [0, -12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[8%] left-[45%] h-64 w-64 rounded-full bg-coral/12 blur-3xl"
        animate={{ scale: [1, 1.16, 1], rotate: [0, 18, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      {!subtle &&
        particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="absolute h-1.5 w-1.5 rounded-full bg-white/45 shadow-[0_0_18px_rgba(255,255,255,.55)]"
            style={{ left: particle.left, top: particle.top }}
            animate={{ y: [0, -28, 0], opacity: [0.25, 0.85, 0.25] }}
            transition={{
              duration: 5 + (particle.id % 4),
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
    </div>
  );
}
