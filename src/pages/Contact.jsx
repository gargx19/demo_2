import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import ContactForm from "../components/ContactForm";
import CTASection from "../components/CTASection";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { courses } from "../data/siteData";
import { usePageMeta } from "../lib/usePageMeta";

const contactFields = [
  { name: "fullName", label: "Full Name", required: true },
  { name: "phone", label: "Phone Number", kind: "phone", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  {
    name: "course",
    label: "Class/Course Interested",
    type: "select",
    required: true,
    options: courses.map((course) => course.title),
  },
  { name: "mode", label: "Preferred Mode", type: "select", required: true, options: ["Online", "Offline", "Hybrid"] },
  { name: "message", label: "Message", type: "textarea", full: true },
];

export default function Contact() {
  usePageMeta(
    "Contact demo 2 | Counseling and Admission Help",
    "Contact demo 2 by phone, WhatsApp, email, or inquiry form for courses, batches, demo classes, and admissions.",
  );

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to a demo 2 Counselor"
        description="Ask about courses, fees, demo classes, batches, results, and admission support."
      />

      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <div className="space-y-5">
            {[
              { icon: Phone, label: "Phone", value: "+91 98765 43210", href: "tel:+919876543210" },
              { icon: Mail, label: "Email", value: "info@demo2.com", href: "mailto:info@demo2.com" },
              { icon: MapPin, label: "Address", value: "demo 2 Learning Campus, Education Street, India" },
            ].map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="premium-card flex gap-4 p-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-aqua/25 bg-aqua/10 text-aqua">
                    <Icon size={22} />
                  </div>
                  <div>
                    <p className="text-sm text-white/50">{item.label}</p>
                    <p className="mt-1 font-semibold text-white">{item.value}</p>
                  </div>
                </div>
              );
              return item.href ? (
                <a key={item.label} href={item.href} className="block">
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}

            <div className="premium-card overflow-hidden">
              <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-aqua/22 via-royal/16 to-aureate/16">
                <div className="rounded-3xl border border-white/18 bg-white/12 px-8 py-5 text-center backdrop-blur-xl">
                  <MapPin className="mx-auto mb-3 text-aqua" />
                  <p className="font-bold text-white">Google Map Placeholder</p>
                  <p className="mt-1 text-sm text-white/62">demo 2 Learning Campus</p>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <a className="btn-secondary justify-center" href="tel:+919876543210">
                <Phone size={17} /> Call Now
              </a>
              <a className="btn-secondary justify-center" href="https://wa.me/919876543210">
                <MessageCircle size={17} /> WhatsApp
              </a>
              <a className="btn-secondary justify-center" href="mailto:info@demo2.com">
                <Mail size={17} /> Email Us
              </a>
            </div>
          </div>

          <ContactForm
            title="Send an Inquiry"
            description="Fill in your details and the demo 2 counseling team will contact you soon."
            fields={contactFields}
            submitLabel="Submit"
            successMessage="Your inquiry has been submitted. Our counselor will contact you soon."
            successModal
          />
        </div>
      </section>

      <section className="section-pad bg-white/[0.025]">
        <SectionHeading
          eyebrow="Counseling Support"
          title="What You Can Ask Us"
          description="Course selection, batch timing, study plan, fees, test series, doubt support, and demo class slots."
        />
      </section>

      <CTASection />
    </>
  );
}
