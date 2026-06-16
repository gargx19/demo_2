import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import CTASection from "../components/CTASection";
import FAQAccordion from "../components/FAQAccordion";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { faqs } from "../data/siteData";
import { usePageMeta } from "../lib/usePageMeta";

export default function FAQ() {
  const [query, setQuery] = useState("");

  usePageMeta(
    "FAQ | demo 2",
    "Find answers about demo 2 courses, online and offline classes, study material, demo classes, enrollment, tests, and parent progress tracking.",
  );

  const filteredFaqs = useMemo(() => {
    const needle = query.toLowerCase();
    return faqs.filter((item) => `${item.question} ${item.answer}`.toLowerCase().includes(needle));
  }, [query]);

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions Before Joining demo 2?"
        description="Find quick answers about courses, batches, demo classes, study material, tests, doubt sessions, and parent progress updates."
      />

      <section className="section-pad">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Everything You Need to Know"
          description="These answers are written for students and parents exploring demo 2."
        />
        <label className="relative mx-auto mb-8 block max-w-2xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/42" size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="form-field pl-11"
            placeholder="Search questions"
            aria-label="Search FAQs"
          />
        </label>
        <FAQAccordion items={filteredFaqs} />
      </section>

      <CTASection title="Still Have Questions?" description="A demo 2 counselor can help you select the right course, batch, and next step." />
    </>
  );
}
