import { CheckCircle2, Crown } from "lucide-react";
import { motion } from "framer-motion";
import { comparisonRows } from "../data/siteData";
import { fadeUp, staggerContainer } from "../lib/animations";

export default function CourseComparison() {
  return (
    <motion.div
      className="mx-auto max-w-7xl"
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, margin: "-80px" }}
    >
      <div className="hidden overflow-hidden rounded-lg border border-white/10 bg-white/[0.055] backdrop-blur-xl lg:block">
        <table className="w-full text-left">
          <thead className="bg-white/[0.06] text-sm text-white">
            <tr>
              <th className="p-5">Feature</th>
              <th className="p-5">Foundation Program</th>
              <th className="p-5">
                <span className="inline-flex items-center gap-2 text-aureate">
                  <Crown size={17} /> Competitive Exam Program
                </span>
              </th>
              <th className="p-5">Crash Course Program</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-sm text-white/66">
            {comparisonRows.map((row) => (
              <tr key={row.label} className="transition hover:bg-aqua/7">
                <td className="p-5 font-semibold text-white">{row.label}</td>
                <td className="p-5">{row.foundation}</td>
                <td className="p-5 text-white/78">{row.competitive}</td>
                <td className="p-5">{row.crash}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-5 lg:hidden">
        {["Foundation Program", "Competitive Exam Program", "Crash Course Program"].map((plan, planIndex) => (
          <motion.article key={plan} className="premium-card p-6" variants={fadeUp}>
            <h3 className="flex items-center gap-2 text-xl font-bold text-white">
              {planIndex === 1 && <Crown className="text-aureate" size={20} />} {plan}
            </h3>
            <div className="mt-5 grid gap-3">
              {comparisonRows.map((row) => {
                const key = planIndex === 0 ? "foundation" : planIndex === 1 ? "competitive" : "crash";
                return (
                  <div key={row.label} className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.045] p-4">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-mint" size={17} />
                    <div>
                      <p className="text-sm font-semibold text-white">{row.label}</p>
                      <p className="mt-1 text-sm text-white/62">{row[key]}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}
