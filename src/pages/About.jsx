import { motion } from "framer-motion";
import { Building2, CheckCircle2, Compass, Gem, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedCounter from "../components/AnimatedCounter";
import CTASection from "../components/CTASection";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { features, stats } from "../data/siteData";
import { usePageMeta } from "../lib/usePageMeta";

const values = ["Discipline", "Clarity", "Consistency", "Confidence", "Student-first approach", "Transparent communication"];
const timeline = [
  { year: "2022", title: "Learning Method Built", copy: "demo 2 shaped its foundation around clarity, testing, and mentorship." },
  { year: "2023", title: "Smart Batch System", copy: "Focused school, entrance, and skill batches were organized for different learning goals." },
  { year: "2024", title: "Performance Tracking", copy: "Student dashboards, parent updates, and score analytics became part of the model." },
  { year: "2026", title: "Premium Demo Experience", copy: "demo 2 now presents a polished, client-ready learning brand experience." },
];
const campus = ["Smart classrooms", "Focused study zones", "Counseling desk", "Test practice hall", "Digital learning support", "Safe campus flow"];

export default function About() {
  usePageMeta(
    "About demo 2 | Modern Coaching Institute",
    "Learn about demo 2, a modern coaching institute built around smart teaching, mentorship, results, and parent trust.",
  );

  return (
    <>
      <PageHero
        eyebrow="About demo 2"
        title="About demo 2"
        description="demo 2 is a modern coaching institute built to make learning simple, effective, and result-oriented."
      />

      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {[
            {
              icon: Compass,
              title: "Mission",
              copy: "To provide high-quality education with expert guidance, smart teaching methods, and personalized support.",
            },
            {
              icon: Gem,
              title: "Vision",
              copy: "To become a trusted learning destination where every student gains confidence, clarity, and success.",
            },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                className="premium-card p-7"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <Icon className="mb-5 text-aqua" size={30} />
                <h2 className="text-2xl font-semibold text-white">{item.title}</h2>
                <p className="mt-4 text-base leading-8 text-white/66">{item.copy}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="section-pad bg-white/[0.025]">
        <SectionHeading
          eyebrow="Values"
          title="The Habits Behind Student Success"
          description="demo 2 is designed around simple values that students and parents can feel every week."
        />
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => (
            <motion.div
              key={value}
              className="premium-card flex items-center gap-4 p-5"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
            >
              <CheckCircle2 className="text-mint" size={21} />
              <span className="font-semibold text-white">{value}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div className="premium-card p-7">
            <HeartHandshake className="mb-5 text-aureate" size={34} />
            <h2 className="section-title">Founder Message</h2>
            <p className="mt-5 text-base leading-8 text-white/68">
              At demo 2, our belief is simple: students perform better when teaching is clear, support is personal, and
              progress is visible. This demo website reflects the kind of premium, modern, parent-friendly institute
              experience that can build trust from the first visit.
            </p>
            <p className="mt-5 font-semibold text-white">Founder, demo 2</p>
          </div>
          <div className="grid gap-4">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                className="premium-card flex gap-5 p-5"
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-aqua/25 bg-aqua/10 text-sm font-black text-aqua">
                  {item.year}
                </div>
                <div>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/62">{item.copy}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white/[0.025]">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="eyebrow">Why Parents Trust Us</p>
            <h2 className="section-title">A learning environment built for clarity and care.</h2>
            <p className="mt-5 text-base leading-8 text-white/68">
              demo 2 combines academic planning, parent communication, safe spaces, and expert counseling so families
              feel informed at every stage.
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {features.slice(0, 6).map((feature) => (
                <div key={feature.title} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                  <ShieldCheck className="text-mint" size={19} />
                  <span className="text-sm font-semibold text-white/76">{feature.title}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="premium-card p-7">
            <Building2 className="mb-5 text-coral" size={32} />
            <h3 className="text-2xl font-semibold text-white">Campus Features</h3>
            <div className="mt-6 grid gap-3">
              {campus.map((item) => (
                <span key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] p-4 text-sm text-white/70">
                  <Sparkles className="text-aqua" size={17} /> {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="premium-card p-5">
                <Icon className="mb-4 text-aqua" size={24} />
                <p className="text-3xl font-black text-white">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </p>
                <p className="mt-1 text-sm text-white/56">{item.label}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <Link className="btn-secondary" to="/contact">
            Book a Free Counseling Session Today
          </Link>
        </div>
      </section>

      <CTASection />
    </>
  );
}
