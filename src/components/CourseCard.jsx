import { ArrowRight, Clock, Flame, Layers3, Signal, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { cardHover } from "../lib/animations";

export default function CourseCard({ course, index = 0, compact = false, highlighted = false }) {
  const Icon = course.icon;

  return (
    <motion.article
      className="premium-card group flex h-full flex-col p-6 [transform-style:preserve-3d]"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.6, delay: index * 0.035, ease: [0.16, 1, 0.3, 1] }}
      whileHover={cardHover}
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-aqua via-aureate to-coral opacity-80" />
      <div className="flex items-start justify-between gap-4">
        <motion.div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-aureate/25 bg-aureate/10 text-aureate" animate={{ y: [0, -4, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
          <Icon size={25} />
        </motion.div>
        <div className="flex flex-col items-end gap-2">
          {highlighted && (
            <span className="whitespace-nowrap rounded-full border border-aureate/30 bg-aureate/15 px-3 py-1 text-xs font-bold text-aureate">
              <Star className="inline" size={13} fill="currentColor" /> Popular
            </span>
          )}
          <span className="whitespace-nowrap rounded-full border border-coral/30 bg-coral/10 px-3 py-1 text-xs font-bold text-coral">
            <Flame size={13} className="inline" /> Limited seats
          </span>
          <span className="whitespace-nowrap rounded-full border border-white/10 bg-white/7 px-3 py-1 text-xs text-white/72">
            {course.category}
          </span>
        </div>
      </div>
      <h3 className="mt-5 text-xl font-semibold text-white">{course.title}</h3>
      <p className="mt-3 text-sm leading-6 text-white/64">{course.description}</p>
      <div className="mt-5 grid gap-3 text-sm text-white/68 sm:grid-cols-2">
        <span className="flex items-center gap-2">
          <Clock size={16} className="text-aqua" /> {course.duration}
        </span>
        <span className="flex items-center gap-2">
          <Layers3 size={16} className="text-mint" /> {course.mode}
        </span>
        <span className="flex items-center gap-2">
          <Signal size={16} className="text-aureate" /> {course.level}
        </span>
        <span className="text-aureate">Fees: Contact for Fees</span>
      </div>
      {!compact && (
        <div className="mt-5 flex flex-wrap gap-2">
          {course.features.slice(0, 3).map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
        </div>
      )}
      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <Link className="btn-small btn-small-primary shine" to="/admission">
          Enroll Now
        </Link>
        <Link className="btn-small btn-small-secondary" to={`/courses/${course.slug}`}>
          View Details <ArrowRight size={15} />
        </Link>
      </div>
    </motion.article>
  );
}
