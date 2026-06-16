import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Download,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedBackground from "../components/AnimatedBackground";
import AnimatedCounter from "../components/AnimatedCounter";
import AdmissionTimeline from "../components/AdmissionTimeline";
import ContactForm from "../components/ContactForm";
import CourseComparison from "../components/CourseComparison";
import CourseCard from "../components/CourseCard";
import CTASection from "../components/CTASection";
import DashboardPreview from "../components/DashboardPreview";
import FAQAccordion from "../components/FAQAccordion";
import FacultyCard from "../components/FacultyCard";
import FeatureCard from "../components/FeatureCard";
import ResultCard from "../components/ResultCard";
import SectionHeading from "../components/SectionHeading";
import TestimonialCard from "../components/TestimonialCard";
import TrustBadges from "../components/TrustBadges";
import {
  courses,
  faqs,
  faculty,
  features,
  parentTrust,
  resultStats,
  results,
  stats,
  testimonials,
} from "../data/siteData";
import { fadeUp, staggerContainer } from "../lib/animations";
import { usePageMeta } from "../lib/usePageMeta";

const demoFields = [
  { name: "studentName", label: "Student Name", required: true, placeholder: "Student name" },
  { name: "parentName", label: "Parent Name", required: true, placeholder: "Parent name" },
  { name: "phone", label: "Phone Number", kind: "phone", required: true, placeholder: "+91 98765 43210" },
  {
    name: "course",
    label: "Course Interested",
    type: "select",
    required: true,
    options: courses.slice(0, 8).map((course) => course.title),
  },
  { name: "date", label: "Preferred Date", type: "date", required: true },
  { name: "mode", label: "Preferred Mode", type: "select", required: true, options: ["Online", "Offline", "Hybrid"] },
];

export default function Home() {
  usePageMeta(
    "demo 2 | Learn Smarter. Score Higher. Build Your Future.",
    "Join demo 2 for premium coaching, expert faculty, test series, doubt support, and result-focused preparation.",
  );

  return (
    <>
      <section className="relative overflow-hidden px-4 pt-32 sm:px-6 lg:px-8">
        <AnimatedBackground />
        <div className="mx-auto grid max-w-7xl items-center gap-12 pb-16 pt-8 lg:grid-cols-[1.05fr_.95fr] lg:pb-24">
          <motion.div
            initial="hidden"
            animate="show"
            variants={staggerContainer}
          >
            <motion.p
              className="eyebrow inline-flex rounded-full border border-aqua/25 bg-aqua/10 px-4 py-2"
              variants={fadeUp}
            >
              Future-ready coaching institute - demo 2
            </motion.p>
            <motion.h1
              className="hero-title text-balance"
              variants={fadeUp}
            >
              Learn <span className="text-gradient">Smarter.</span> Score <span className="text-gradient">Higher.</span> Build Your Future.
            </motion.h1>
            <motion.p
              className="mt-6 max-w-2xl text-lg leading-8 text-white/72"
              variants={fadeUp}
            >
              Experience result-focused coaching with expert mentors, smart classrooms, doubt support, weekly tests,
              and personalized guidance designed for modern students.
            </motion.p>
            <motion.div
              className="mt-8 flex flex-col gap-3 sm:flex-row"
              variants={fadeUp}
            >
              <Link className="btn-primary shine" to="/courses">
                Explore Courses <ArrowRight size={18} />
              </Link>
              <Link className="btn-secondary" to="/contact">
                <MessageCircle size={18} /> Book Free Counseling
              </Link>
            </motion.div>
            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              variants={fadeUp}
            >
              <button
                type="button"
                className="btn-quiet"
                onClick={() => window.alert("Brochure will be available soon.")}
              >
                <Download size={17} /> Download Brochure
              </button>
              <Link className="btn-quiet" to="/admission">
                <PlayCircle size={17} /> Book Free Demo Class
              </Link>
              <Link className="btn-quiet" to="/testimonials">
                <PlayCircle size={17} /> Watch Student Success Stories
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.92, x: 28 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
          >
            <DashboardPreview />
          </motion.div>
        </div>

        <div className="mx-auto grid max-w-7xl gap-4 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                className="premium-card p-5"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Icon className="mb-4 text-aqua" size={24} />
                <p className="text-3xl font-black text-white">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </p>
                <p className="mt-1 text-sm text-white/56">{item.label}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <TrustBadges />

      <section className="section-pad">
        <SectionHeading
          eyebrow="Why Choose demo 2"
          title="Personalized Support. Proven Results."
          description="Every learning experience at demo 2 is designed to help students stay focused, supported, and confident."
        />
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </section>

      <section className="section-pad bg-white/[0.025]">
        <SectionHeading
          eyebrow="Expert Coaching for Every Learning Goal"
          title="Explore Courses at demo 2"
          description="Choose from school programs, competitive exam preparation, skill courses, and focused crash programs."
        />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3">
          {courses.slice(0, 10).map((course, index) => (
            <CourseCard key={course.slug} course={course} index={index} compact={index > 5} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link className="btn-secondary" to="/courses">
            View All Courses <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="section-pad">
        <SectionHeading
          eyebrow="Our Students, Our Pride"
          title="Results That Build Confidence"
          description="These demo results show the type of focused progress demo 2 is built to support."
        />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-4">
          {results.slice(0, 4).map((result, index) => (
            <ResultCard key={result.name} result={result} index={index} />
          ))}
        </div>
        <div className="mx-auto mt-8 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {resultStats.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                className="premium-card p-5"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                <Icon className="mb-4 text-aureate" size={24} />
                <p className="text-3xl font-black text-white">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </p>
                <p className="mt-1 text-sm text-white/56">{item.label}</p>
              </motion.div>
            );
          })}
        </div>
        <div className="testimonial-marquee mx-auto mt-10 max-w-7xl">
          <div className="testimonial-track">
            {[...results, ...results].map((result, index) => (
              <div key={`${result.name}-${index}`} className="min-w-[280px] rounded-lg border border-white/10 bg-white/[0.055] p-4 text-sm text-white/68">
                <span className="font-bold text-white">{result.name}</span> - {result.exam} - <span className="text-aureate">{result.score}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white/[0.025]">
        <SectionHeading
          eyebrow="Learn with Confidence"
          title="Meet the Mentors Behind the Results"
          description="demo 2 faculty members combine subject depth, exam strategy, and friendly mentorship."
        />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-4">
          {faculty.slice(0, 4).map((member, index) => (
            <FacultyCard key={member.name} member={member} index={index} />
          ))}
        </div>
      </section>

      <section className="section-pad overflow-hidden">
        <SectionHeading
          eyebrow="Trusted by Students and Parents"
          title="Real Feedback, Real Confidence"
          description="Hear what learners and families say about the demo 2 experience."
        />
        <div className="testimonial-marquee mx-auto max-w-7xl">
          <div className="testimonial-track">
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <TestimonialCard key={`${testimonial.name}-${index}`} testimonial={testimonial} index={index % 6} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white/[0.025]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Designed for Focused Learning</p>
            <h2 className="section-title">Student progress, visible every week.</h2>
            <p className="mt-5 text-base leading-8 text-white/68">
              demo 2 combines classroom teaching with performance dashboards, mentor remarks, attendance tracking, and
              doubt support so every student knows exactly what to improve next.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {["Attendance tracking", "Test score progress", "Doubt status", "Upcoming class"].map((item) => (
                <span key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] p-4 text-sm text-white/72">
                  <Sparkles size={17} className="text-aqua" /> {item}
                </span>
              ))}
            </div>
          </div>
          <DashboardPreview />
        </div>
      </section>

      <section className="section-pad">
        <SectionHeading
          eyebrow="Course Comparison"
          title="Choose the Right Learning Track"
          description="Compare demo 2 program formats quickly before speaking with a counselor."
        />
        <CourseComparison />
      </section>

      <section className="section-pad bg-white/[0.025]">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Why Parents Trust demo 2</p>
            <h2 className="section-title">Transparent, safe, and student-first.</h2>
            <p className="mt-5 text-base leading-8 text-white/68">
              Parents choose demo 2 because communication is clear, batches are focused, and progress is shared with
              honesty.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {parentTrust.map((item, index) => (
              <motion.div
                key={item}
                className="premium-card flex items-center gap-3 p-5"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
              >
                <ShieldCheck className="text-mint" size={20} />
                <span className="text-sm font-semibold text-white/78">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <SectionHeading
          eyebrow="Admission Process"
          title="Start Learning in Four Simple Steps"
          description="A counselor helps you choose the right course, batch, and preparation plan."
        />
        <AdmissionTimeline />
      </section>

      <section className="section-pad bg-white/[0.025]">
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="eyebrow">Book Free Demo Class</p>
            <h2 className="section-title">Experience demo 2 before you enroll.</h2>
            <p className="mt-5 text-base leading-8 text-white/68">
              Share a few details and the demo 2 counseling team will help you reserve a suitable demo class slot.
            </p>
            <div className="mt-7 flex items-center gap-3 rounded-2xl border border-aureate/25 bg-aureate/10 p-4 text-sm text-aureate">
              <ClipboardList size={20} /> Limited demo seats are available this week.
            </div>
          </div>
          <ContactForm
            title="Free Demo Class Request"
            description="No backend is connected in this demo. The form validates and shows a success state."
            fields={demoFields}
            submitLabel="Book Demo Class"
            successMessage="Your free demo class request has been submitted. Our counselor will contact you soon."
            successModal
          />
        </div>
      </section>

      <section className="section-pad">
        <SectionHeading
          eyebrow="FAQ Preview"
          title="Questions Before Joining demo 2?"
          description="Quick answers about courses, batches, demo classes, study material, tests, and parent updates."
        />
        <FAQAccordion items={faqs.slice(0, 5)} />
        <div className="mt-8 text-center">
          <Link className="btn-secondary" to="/faq">
            View All FAQs <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <CTASection />
    </>
  );
}
