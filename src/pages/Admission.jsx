import ContactForm from "../components/ContactForm";
import CTASection from "../components/CTASection";
import AdmissionTimeline from "../components/AdmissionTimeline";
import PageHero from "../components/PageHero";
import { courses } from "../data/siteData";
import { usePageMeta } from "../lib/usePageMeta";

const admissionFields = [
  { name: "studentName", label: "Student Name", required: true },
  { name: "parentName", label: "Parent Name", required: true },
  { name: "phone", label: "Phone Number", kind: "phone", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "currentClass", label: "Current Class", required: true },
  {
    name: "course",
    label: "Course Interested",
    type: "select",
    required: true,
    options: courses.map((course) => course.title),
  },
  {
    name: "batch",
    label: "Preferred Batch Time",
    type: "select",
    required: true,
    options: ["Morning", "Afternoon", "Evening", "Weekend", "Online Live", "Crash Course"],
  },
  { name: "mode", label: "Learning Mode", type: "select", required: true, options: ["Online", "Offline", "Hybrid"] },
  { name: "city", label: "City", required: true },
  { name: "message", label: "Message", type: "textarea", full: true },
];

export default function Admission() {
  usePageMeta(
    "Admission Form | demo 2",
    "Submit the demo 2 admission inquiry form for courses, batches, free counseling, and demo class support.",
  );

  return (
    <>
      <PageHero
        eyebrow="Inquiry / Admission Form"
        title="Apply to demo 2"
        description="Submit your details and a demo 2 counselor will contact you with course, batch, and admission guidance."
      />

      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.82fr_1.18fr]">
          <div className="premium-card p-7">
            <p className="eyebrow">Admissions Open</p>
            <h2 className="section-title">Your Success Starts Here</h2>
            <p className="mt-5 text-base leading-8 text-white/68">
              Fill this form to request counseling, reserve a seat, or book a free demo class at demo 2. No backend is
              connected in this demo, but validation and success states are fully interactive.
            </p>
            <div className="mt-7 grid gap-3 text-sm text-white/68">
              {["Free counseling", "Course recommendation", "Batch selection", "Demo class guidance", "Limited seats notice", "Counselor support"].map((item) => (
                <span key={item} className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">{item}</span>
              ))}
            </div>
          </div>
          <ContactForm
            title="Admission Application"
            description="Required fields are validated before submission."
            fields={admissionFields}
            submitLabel="Submit Application"
            successMessage="Thank you! Our counselor will contact you soon."
            successModal
          />
        </div>
      </section>

      <section className="section-pad bg-white/[0.025]">
        <AdmissionTimeline />
      </section>

      <CTASection title="Need Help Choosing a Course?" description="Contact demo 2 before submitting if you want a counselor to recommend the best program." />
    </>
  );
}
