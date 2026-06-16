import { motion } from "framer-motion";
import { BookMarked, ClipboardCheck, Headphones, Layers3, ShieldCheck, UsersRound } from "lucide-react";
import { fadeUp, staggerContainer } from "../lib/animations";

const badges = [
  { label: "Expert Mentors", icon: UsersRound },
  { label: "Weekly Tests", icon: ClipboardCheck },
  { label: "Doubt Support", icon: Headphones },
  { label: "Small Batches", icon: Layers3 },
  { label: "Parent Updates", icon: ShieldCheck },
  { label: "Smart Study Material", icon: BookMarked },
];

export default function TrustBadges() {
  return (
    <section className="relative px-4 pb-14 sm:px-6 lg:px-8">
      <motion.div
        className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, margin: "-80px" }}
      >
        {badges.map((badge) => {
          const Icon = badge.icon;
          return (
            <motion.div key={badge.label} className="premium-card group flex items-center gap-3 p-4" variants={fadeUp}>
              <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-aqua/25 bg-aqua/10 text-aqua transition group-hover:rotate-6 group-hover:scale-105">
                <Icon size={20} />
              </span>
              <span className="text-sm font-bold text-white/78">{badge.label}</span>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
