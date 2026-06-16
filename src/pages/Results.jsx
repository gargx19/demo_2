import { useMemo, useState } from "react";
import AnimatedCounter from "../components/AnimatedCounter";
import CTASection from "../components/CTASection";
import PageHero from "../components/PageHero";
import ResultCard from "../components/ResultCard";
import SectionHeading from "../components/SectionHeading";
import { resultStats, results, testimonials } from "../data/siteData";
import { usePageMeta } from "../lib/usePageMeta";

const filters = ["All", "Boards", "JEE", "NEET", "CUET", "Skill Courses"];

export default function Results() {
  const [active, setActive] = useState("All");

  usePageMeta(
    "Results | demo 2 Student Achievements",
    "See demo student achievements, score improvements, toppers, and success stories from demo 2.",
  );

  const filtered = useMemo(() => results.filter((item) => active === "All" || item.exam === active), [active]);

  return (
    <>
      <PageHero
        eyebrow="Results"
        title="Results That Speak for Themselves"
        description="demo 2 celebrates focused practice, disciplined learning, and measurable student growth through result-driven coaching."
      />

      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {resultStats.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="premium-card p-5">
                <Icon className="mb-4 text-aureate" size={25} />
                <p className="text-3xl font-black text-white">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </p>
                <p className="mt-1 text-sm text-white/56">{item.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section-pad bg-white/[0.025]">
        <SectionHeading
          eyebrow="Topper Wall"
          title="Our Students, Our Pride"
          description="Filter demo achievements by exam category and explore the result wall."
        />
        <div className="mx-auto mb-8 flex max-w-7xl flex-wrap justify-center gap-2">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              onClick={() => setActive(filter)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                active === filter
                  ? "border-aqua/35 bg-aqua/15 text-aqua"
                  : "border-white/10 bg-white/[0.055] text-white/62 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-4">
          {filtered.map((result, index) => (
            <ResultCard key={result.name} result={result} index={index} />
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Before and After</p>
            <h2 className="section-title">Visible Score Improvement</h2>
            <p className="mt-5 text-base leading-8 text-white/68">
              demo 2 tracks test performance across weeks so students can see exactly how consistent practice improves
              outcomes.
            </p>
          </div>
          <div className="premium-card p-6">
            {[
              ["Mathematics", "54%", "88%"],
              ["Physics", "48%", "82%"],
              ["Biology", "62%", "91%"],
              ["English", "68%", "93%"],
            ].map(([subject, before, after]) => (
              <div key={subject} className="mb-5 last:mb-0">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-semibold text-white">{subject}</span>
                  <span className="text-white/58">{before} to {after}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-aqua via-aureate to-coral" style={{ width: after }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white/[0.025]">
        <SectionHeading
          eyebrow="Success Stories"
          title="Students Who Found Their Rhythm"
          description="Demo stories from learners who gained structure, confidence, and exam temperament at demo 2."
        />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {testimonials.slice(0, 3).map((item) => (
            <article key={item.name} className="premium-card p-6">
              <h3 className="text-lg font-semibold text-white">{item.name}</h3>
              <p className="mt-1 text-sm text-aqua">{item.course}</p>
              <p className="mt-4 text-sm leading-7 text-white/66">"{item.review}"</p>
            </article>
          ))}
        </div>
      </section>

      <CTASection title="Become Our Next Success Story" description="Join demo 2 and build a preparation plan that is clear, consistent, and mentor-supported." />
    </>
  );
}
