import { Play, Star } from "lucide-react";
import CTASection from "../components/CTASection";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import TestimonialCard from "../components/TestimonialCard";
import { testimonials } from "../data/siteData";
import { usePageMeta } from "../lib/usePageMeta";

export default function Testimonials() {
  usePageMeta(
    "Testimonials | demo 2 Student and Parent Reviews",
    "Read student testimonials, parent reviews, success stories, and demo video testimonial placeholders for demo 2.",
  );

  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="Trusted by Students and Parents"
        description="Students and families choose demo 2 for clarity, support, discipline, and visible academic progress."
      />

      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[.85fr_1.15fr]">
          <div className="premium-card p-7">
            <p className="eyebrow">Rating Summary</p>
            <h2 className="section-title">4.9 average demo rating</h2>
            <div className="mt-5 flex text-aureate">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} fill="currentColor" />
              ))}
            </div>
            <p className="mt-5 text-base leading-8 text-white/68">
              demo 2 feedback highlights expert faculty, test practice, mentor support, parent updates, and a focused
              learning environment.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {testimonials.slice(0, 2).map((testimonial, index) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white/[0.025]">
        <SectionHeading
          eyebrow="Video Testimonials"
          title="Stories You Can Present to Clients"
          description="These polished placeholders can be replaced with real student videos later."
        />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {testimonials.slice(0, 3).map((testimonial) => (
            <article key={testimonial.name} className="premium-card overflow-hidden">
              <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-aqua/25 via-royal/20 to-coral/20">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.12),transparent_35%,rgba(0,0,0,.12))]" />
                <button type="button" className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/12 text-white backdrop-blur-xl" aria-label="Play testimonial">
                  <Play fill="currentColor" />
                </button>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-white">{testimonial.name}</h3>
                <p className="mt-1 text-sm text-aqua">{testimonial.course}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <SectionHeading
          eyebrow="Masonry Reviews"
          title="Written Reviews and Parent Voices"
          description="A mix of student success stories and parent confidence signals."
        />
        <div className="mx-auto columns-1 gap-5 space-y-5 md:columns-2 xl:columns-3 max-w-7xl">
          {testimonials.map((testimonial, index) => (
            <div key={testimonial.name} className="break-inside-avoid">
              <TestimonialCard testimonial={testimonial} index={index} />
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-white/[0.025]">
        <SectionHeading
          eyebrow="Auto Carousel"
          title="Confidence on Repeat"
          description="A smooth testimonial loop keeps social proof visible without overwhelming the page."
        />
        <div className="testimonial-marquee mx-auto max-w-7xl">
          <div className="testimonial-track">
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <TestimonialCard key={`${testimonial.name}-${index}`} testimonial={testimonial} index={index % 6} />
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Book a Free Counseling Session Today" description="Let a demo 2 counselor help you choose the right course, batch, and next step." />
    </>
  );
}
