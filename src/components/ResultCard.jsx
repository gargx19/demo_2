import { Medal, Quote } from "lucide-react";
import { motion } from "framer-motion";

export default function ResultCard({ result, index = 0 }) {
  const initials = result.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <motion.article
      className="premium-card group p-6"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      whileHover={{ y: -8 }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-aureate/25 bg-gradient-to-br from-aureate/18 to-aqua/12 text-sm font-black text-white">
          {initials}
        </div>
        <span className="chip">{result.exam}</span>
      </div>
      <h3 className="mt-5 text-xl font-semibold text-white">{result.name}</h3>
      <p className="mt-2 flex items-center gap-2 text-2xl font-bold text-gradient">
        <Medal className="text-aureate" size={22} /> {result.score}
      </p>
      <p className="mt-4 text-sm text-white/62">{result.course}</p>
      <p className="mt-2 text-xs text-white/42">{result.year}</p>
      {result.quote && (
        <p className="mt-5 flex gap-3 text-sm leading-6 text-white/62">
          <Quote className="shrink-0 text-aqua" size={17} /> {result.quote}
        </p>
      )}
    </motion.article>
  );
}
