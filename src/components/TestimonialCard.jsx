import { Star } from "lucide-react";
import { motion } from "framer-motion";

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

export default function TestimonialCard({ testimonial, index = 0 }) {
  return (
    <motion.article
      className="premium-card h-full min-w-[280px] p-6 sm:min-w-[360px]"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
    >
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/12 bg-gradient-to-br from-aqua/22 to-coral/18 text-sm font-bold text-white">
          {initials(testimonial.name)}
        </div>
        <div>
          <h3 className="font-semibold text-white">{testimonial.name}</h3>
          <p className="text-sm text-white/58">{testimonial.course}</p>
        </div>
      </div>
      <div className="mt-5 flex text-aureate" aria-label={`${testimonial.rating} star rating`}>
        {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
          <Star key={starIndex} size={17} fill="currentColor" />
        ))}
      </div>
      <p className="mt-5 text-sm leading-7 text-white/68">"{testimonial.review}"</p>
      <span className="mt-6 inline-flex rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs capitalize text-white/62">
        {testimonial.type}
      </span>
    </motion.article>
  );
}
