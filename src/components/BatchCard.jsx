import { CalendarDays, Clock3, RadioTower, Users } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function BatchCard({ batch, index = 0 }) {
  const totalSeats = batch.totalSeats || 24;
  const filledPercent = Math.round(((totalSeats - batch.seatsLeft) / totalSeats) * 100);

  return (
    <motion.article
      className="premium-card h-full p-6"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.52, delay: index * 0.04 }}
      whileHover={{ y: -8 }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow !mb-2">{batch.batchName}</p>
          <h3 className="text-xl font-semibold text-white">{batch.course}</h3>
        </div>
        <span className="rounded-full border border-coral/30 bg-coral/10 px-3 py-1 text-xs font-semibold text-coral">
          {batch.seatsLeft} seats left
        </span>
      </div>
      <div className="mt-6 grid gap-3 text-sm text-white/66">
        <span className="flex items-center gap-3">
          <CalendarDays size={17} className="text-aqua" /> {batch.days}
        </span>
        <span className="flex items-center gap-3">
          <Clock3 size={17} className="text-aureate" /> {batch.time}
        </span>
        <span className="flex items-center gap-3">
          <RadioTower size={17} className="text-mint" /> {batch.mode}
        </span>
        <span className="flex items-center gap-3">
          <Users size={17} className="text-coral" /> Starts {batch.startDate}
        </span>
      </div>
      <div className="mt-6">
        <div className="mb-2 flex justify-between text-xs text-white/52">
          <span>Seat availability</span>
          <span>{filledPercent}% filled</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-coral via-aureate to-aqua"
            initial={{ width: 0 }}
            whileInView={{ width: `${filledPercent}%` }}
            viewport={{ once: false }}
            transition={{ duration: 0.9, delay: index * 0.05 }}
          />
        </div>
      </div>
      <Link className="btn-small btn-small-primary mt-7 w-full justify-center" to="/admission">
        Reserve Seat
      </Link>
    </motion.article>
  );
}
