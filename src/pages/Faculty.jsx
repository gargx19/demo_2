import { CheckCircle2 } from "lucide-react";
import CTASection from "../components/CTASection";
import FacultyCard from "../components/FacultyCard";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { faculty } from "../data/siteData";
import { usePageMeta } from "../lib/usePageMeta";

const supportPoints = [
  "Concept clarity",
  "Regular doubt sessions",
  "Personalized feedback",
  "Exam strategy",
  "Motivation and discipline",
];

export default function Faculty() {
  usePageMeta(
    "Faculty | demo 2 Experienced Mentors",
    "Meet demo 2 faculty mentors for Physics, Mathematics, Chemistry, Biology, English, and Computer Science.",
  );

  return (
    <>
      <PageHero
        eyebrow="Faculty"
        title="Learn from Experienced Mentors"
        description="demo 2 faculty members combine subject expertise, exam strategy, and personal mentorship to help students learn with confidence."
      />

      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3">
          {faculty.map((member, index) => (
            <FacultyCard key={member.name} member={member} index={index} />
          ))}
        </div>
      </section>

      <section className="section-pad bg-white/[0.025]">
        <SectionHeading
          eyebrow="Teacher Support System"
          title="How Our Teachers Support Students"
          description="Mentorship at demo 2 is practical, consistent, and designed for academic confidence."
        />
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {supportPoints.map((point) => (
            <div key={point} className="premium-card p-5 text-center">
              <CheckCircle2 className="mx-auto mb-4 text-mint" size={24} />
              <h3 className="text-sm font-semibold text-white">{point}</h3>
            </div>
          ))}
        </div>
      </section>

      <CTASection title="Meet a demo 2 Counselor" description="Get guidance on the right course, mentor, and batch for your learning goal." />
    </>
  );
}
