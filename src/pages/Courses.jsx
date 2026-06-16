import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, Star } from "lucide-react";
import { useMemo, useState } from "react";
import CourseComparison from "../components/CourseComparison";
import CourseCard from "../components/CourseCard";
import CTASection from "../components/CTASection";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { courses } from "../data/siteData";
import { usePageMeta } from "../lib/usePageMeta";

const tabs = ["All", "School", "Competitive Exams", "Skill Courses", "Crash Courses"];

export default function Courses() {
  const [activeTab, setActiveTab] = useState("All");
  const [query, setQuery] = useState("");

  usePageMeta(
    "Courses | demo 2 Coaching Programs",
    "Explore demo 2 courses for school classes, JEE, NEET, CUET, spoken English, computers, coding, aptitude, crash courses, and mentorship.",
  );

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesTab = activeTab === "All" || course.category === activeTab;
      const content = `${course.title} ${course.category} ${course.description} ${course.mode}`.toLowerCase();
      return matchesTab && content.includes(query.toLowerCase());
    });
  }, [activeTab, query]);

  return (
    <>
      <PageHero
        eyebrow="Courses"
        title="Expert Coaching for Every Learning Goal"
        description="Search and compare premium demo 2 programs for school success, entrance exams, skills, crash preparation, and personalized support."
      />

      <section className="section-pad">
        <div className="mx-auto mb-8 flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" aria-label="Course filters">
            {tabs.map((tab) => (
              <button
                type="button"
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  activeTab === tab
                    ? "border-aqua/35 bg-aqua/15 text-aqua shadow-glow"
                    : "border-white/10 bg-white/[0.055] text-white/62 hover:border-white/25 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <label className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/42" size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="form-field pl-11"
              placeholder="Search courses"
              aria-label="Search courses"
            />
          </label>
        </div>

        <div className="mx-auto mb-8 flex max-w-7xl items-center gap-3 rounded-2xl border border-aureate/25 bg-aureate/10 p-4 text-sm text-aureate">
          <SlidersHorizontal size={18} /> Fees: Contact for Fees. Counselors will recommend the best plan after a free
          conversation.
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={`${activeTab}-${query}`}
            className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            {filteredCourses.map((course, index) => (
              <div key={course.slug} className="relative">
                {index === 0 && (
                  <span className="absolute left-4 top-4 z-10 rounded-full border border-aureate/30 bg-aureate/15 px-3 py-1 text-xs font-bold text-aureate">
                    <Star className="inline" size={13} fill="currentColor" /> Popular
                  </span>
                )}
                <CourseCard course={course} index={index} />
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {!filteredCourses.length && (
          <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/[0.055] p-8 text-center text-white/68">
            No matching courses found. Try another keyword or filter.
          </div>
        )}
      </section>

      <section className="section-pad">
        <SectionHeading
          eyebrow="Compare Tracks"
          title="Choose the Right demo 2 Program"
          description="A quick premium comparison for foundation, competitive exam, and crash-course learners."
        />
        <CourseComparison />
      </section>

      <section className="section-pad bg-white/[0.025]">
        <SectionHeading
          eyebrow="Program Details"
          title="What Every demo 2 Course Includes"
          description="Each program is built with structured lessons, practice, tests, doubt support, parent updates, and mentorship."
        />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            ["Smart Study Material", "Concept notes, worksheets, revision sheets, and exam-style practice."],
            ["Regular Testing", "Weekly topic tests, full mocks, performance analytics, and mentor feedback."],
            ["Doubt Support", "Dedicated doubt windows, small-group attention, and personal guidance."],
          ].map(([title, copy]) => (
            <article key={title} className="premium-card p-6">
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/62">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <CTASection title="Find the Right Course at demo 2" description="Talk to a counselor and get a custom recommendation based on your class, goal, and schedule." />
    </>
  );
}
