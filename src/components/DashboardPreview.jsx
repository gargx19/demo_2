import { motion } from "framer-motion";
import { Award, CheckCircle2, Clock, Flame, MessageSquare, TrendingUp, UserRoundCheck } from "lucide-react";

const rows = [
  { label: "Attendance", value: "92%", icon: CheckCircle2, color: "text-mint" },
  { label: "Test Score", value: "86%", icon: TrendingUp, color: "text-aqua" },
  { label: "Pending Doubts", value: "2", icon: MessageSquare, color: "text-aureate" },
  { label: "Next Class", value: "Physics at 5 PM", icon: Clock, color: "text-coral" },
  { label: "Mentor Remark", value: "Excellent improvement", icon: UserRoundCheck, color: "text-mint" },
  { label: "Weekly Rank", value: "Top 8%", icon: Award, color: "text-aureate" },
  { label: "Learning Streak", value: "21 Days", icon: Flame, color: "text-coral" },
];

export default function DashboardPreview() {
  return (
    <motion.div
      className="premium-card relative overflow-hidden p-5 sm:p-6"
      initial={{ opacity: 0, x: 32 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      animate={{ y: [0, -8, 0] }}
      whileHover={{ y: -10, rotateX: 1.5, rotateY: -1.5 }}
    >
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-r from-aqua/18 via-aureate/12 to-coral/16" />
      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-aqua">Student Dashboard</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">Progress Tracking</h3>
          </div>
          <span className="rounded-full border border-mint/30 bg-mint/10 px-3 py-1 text-xs font-semibold text-mint">
            Live
          </span>
        </div>
        <div className="mt-6 grid gap-3">
          {rows.map((row, index) => {
            const Icon = row.icon;
            return (
              <motion.div
                key={row.label}
                className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.055] p-4"
                animate={{ y: [0, index % 2 ? 4 : -4, 0] }}
                transition={{ duration: 4 + index * 0.3, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="flex items-center gap-3 text-sm text-white/72">
                  <Icon className={row.color} size={18} /> {row.label}
                </span>
                <span className="text-sm font-semibold text-white">{row.value}</span>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            ["Test Timeline", "86%", "from-aqua to-aureate"],
            ["Syllabus Pace", "74%", "from-coral to-orchid"],
          ].map(([label, width, tone]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-black/18 p-4">
              <div className="mb-3 flex justify-between text-xs text-white/58">
                <span>{label}</span>
                <span className="font-bold text-white">{width}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${tone}`}
                  initial={{ width: 0 }}
                  whileInView={{ width }}
                  viewport={{ once: false }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
