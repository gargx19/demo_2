import { ArrowRight, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function CTASection({
  title = "Ready to Start Your Success Journey?",
  description = "Book a free counseling session with demo 2 and get a clear learning plan for your goals.",
}) {
  return (
    <section className="section-pad">
      <motion.div
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-white/14 bg-white/[0.07] p-8 shadow-glow backdrop-blur-xl sm:p-12"
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_25%,rgba(41,231,255,.22),transparent_32%),radial-gradient(circle_at_85%_50%,rgba(247,201,72,.18),transparent_28%),linear-gradient(135deg,rgba(70,103,255,.14),rgba(255,107,138,.08))]" />
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Admissions Open</p>
            <h2 className="section-title">{title}</h2>
            <p className="mt-4 text-base leading-7 text-white/70">{description}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link className="btn-primary shine" to="/admission">
              Apply for Admission <ArrowRight size={18} />
            </Link>
            <Link className="btn-secondary" to="/contact">
              <MessageCircle size={18} /> Talk to Counselor
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
