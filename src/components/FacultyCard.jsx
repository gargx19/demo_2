import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

export default function FacultyCard({ member, index = 0 }) {
  return (
    <motion.article
      className="premium-card group relative h-full overflow-hidden p-6"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.52, delay: index * 0.045 }}
      whileHover={{ y: -8 }}
    >
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-r from-aqua/18 via-aureate/12 to-coral/18 opacity-80" />
      <div className="relative">
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/15 bg-gradient-to-br from-aqua/22 via-royal/22 to-aureate/18 text-xl font-bold text-white shadow-glow">
            {initials(member.name)}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">{member.name}</h3>
            <p className="text-sm text-aqua">{member.subject}</p>
            <p className="mt-1 text-xs text-white/55">{member.experience}</p>
          </div>
        </div>
        <div className="mt-6 space-y-3 text-sm text-white/66">
          <p>
            <span className="text-white/90">Qualification:</span> {member.qualification}
          </p>
          <p>
            <span className="text-white/90">Specialization:</span> {member.specialization}
          </p>
          <p className="leading-6">{member.bio}</p>
        </div>
        <div className="mt-6 flex items-center justify-between gap-4">
          <span className="flex items-center gap-1 rounded-full border border-aureate/25 bg-aureate/10 px-3 py-1 text-sm text-aureate">
            <Star size={15} fill="currentColor" /> {member.rating}
          </span>
          <Link className="text-sm font-semibold text-white underline-offset-4 hover:text-aqua hover:underline" to="/faculty">
            View Profile
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
