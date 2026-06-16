import { ArrowLeft, CheckCircle2, Clock, Layers3, Send, UsersRound } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import ContactForm from "../components/ContactForm";
import CTASection from "../components/CTASection";
import FAQAccordion from "../components/FAQAccordion";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { courses, faculty, faqs } from "../data/siteData";
import { usePageMeta } from "../lib/usePageMeta";

const inquiryFields = [
  { name: "student", label: "Name", required: true },
  { name: "phone", label: "Phone Number", kind: "phone", required: true },
  { name: "course", label: "Course", required: true, disabled: true },
  {
    name: "batch",
    label: "Preferred Batch",
    type: "select",
    required: true,
    options: ["Morning", "Afternoon", "Evening", "Weekend", "Online Live", "Crash Course"],
  },
  { name: "mode", label: "Preferred Mode", type: "select", required: true, options: ["Online", "Offline", "Hybrid"] },
  { name: "message", label: "Message", type: "textarea", full: true },
];

export default function CourseDetail() {
  const { slug } = useParams();
  const course = courses.find((item) => item.slug === slug);

  if (!course) return <Navigate to="/courses" replace />;

  const Icon = course.icon;

  usePageMeta(
    `${course.title} | demo 2`,
    `${course.title} at demo 2 includes expert faculty, structured practice, test series, doubt support, and mentorship.`,
  );

  return (
    <>
      <PageHero
        eyebrow="Course Detail"
        title={course.title}
        description={course.description}
      >
        <Link className="btn-quiet" to="/courses">
          <ArrowLeft size={17} /> Back to Courses
        </Link>
      </PageHero>

      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_380px]">
          <div className="space-y-8">
            <div className="premium-card p-7">
              <div className="flex flex-wrap gap-4">
                <span className="chip"><Clock size={15} /> {course.duration}</span>
                <span className="chip"><Layers3 size={15} /> {course.mode}</span>
                <span className="chip"><UsersRound size={15} /> {course.level}</span>
              </div>
              <div className="mt-8 grid gap-6 md:grid-cols-[80px_1fr]">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-aqua/25 bg-aqua/10 text-aqua">
                  <Icon size={36} />
                </div>
                <div>
                  <h2 className="section-title">Course Overview</h2>
                  <p className="mt-4 text-base leading-8 text-white/68">
                    This demo 2 program gives students a clear learning roadmap, expert instruction, regular testing,
                    doubt support, study material, and performance feedback. It is designed for students who want
                    disciplined preparation without feeling lost.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {[
                ["Who should join", ["Students who want structured learning", "Learners preparing for exams", "Students needing doubt support"]],
                ["What students will learn", ["Concept clarity", "Problem solving", "Exam strategy", "Revision discipline"]],
                ["Study material details", ["Printed or digital notes", "Worksheets", "Practice tests", "Revision sheets"]],
                ["Test series details", ["Weekly topic tests", "Monthly mocks", "Detailed solutions", "Performance reports"]],
                ["Doubt support details", ["Dedicated doubt sessions", "After-test discussions", "Mentor feedback", "Small-group support"]],
                ["Benefits", course.benefits],
              ].map(([title, items]) => (
                <article key={title} className="premium-card p-6">
                  <h3 className="text-xl font-semibold text-white">{title}</h3>
                  <div className="mt-4 grid gap-3">
                    {items.map((item) => (
                      <span key={item} className="flex items-center gap-3 text-sm text-white/68">
                        <CheckCircle2 className="text-mint" size={17} /> {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="premium-card p-7">
              <h2 className="section-title">Weekly Schedule</h2>
              <p className="mt-4 text-base text-white/68">{course.schedule}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {["Concept Class", "Practice Lab", "Test Review"].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                    <p className="font-semibold text-white">{item}</p>
                    <p className="mt-2 text-sm text-white/56">Included every learning cycle.</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading
                align="left"
                eyebrow="Faculty Involved"
                title="Mentors Who Support This Track"
                description="Faculty allocation may vary by batch, but demo 2 keeps every program mentor-supported."
              />
              <div className="grid gap-4 sm:grid-cols-2">
                {faculty.slice(0, 4).map((member) => (
                  <div key={member.name} className="premium-card p-5">
                    <h3 className="font-semibold text-white">{member.name}</h3>
                    <p className="mt-1 text-sm text-aqua">{member.subject}</p>
                    <p className="mt-3 text-sm text-white/58">{member.experience}</p>
                  </div>
                ))}
              </div>
            </div>

            <FAQAccordion items={faqs.slice(0, 5)} />
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <ContactForm
              title="Course Inquiry"
              description={`Ask demo 2 about ${course.title}, available batches, fees, and demo class options.`}
              fields={inquiryFields.map((field) =>
                field.name === "course" ? { ...field, defaultValue: course.title } : field,
              )}
              submitLabel="Send Inquiry"
              successMessage="Thank you! Our counselor will contact you soon."
              successModal
            />
            <Link className="btn-primary shine mt-4 w-full justify-center" to="/admission">
              <Send size={18} /> Apply Now
            </Link>
          </aside>
        </div>
      </section>

      <CTASection title={`Ready for ${course.title}?`} description="Reserve a seat, book counseling, or request a free demo class with demo 2." />
    </>
  );
}
