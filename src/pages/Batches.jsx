import { useEffect, useMemo, useState } from "react";
import BatchCard from "../components/BatchCard";
import CTASection from "../components/CTASection";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { batches } from "../data/siteData";
import { usePageMeta } from "../lib/usePageMeta";

function getCountdown(targetDate) {
  const diff = Math.max(new Date(targetDate).getTime() - Date.now(), 0);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export default function Batches() {
  const nextBatch = useMemo(() => [...batches].sort((a, b) => new Date(a.startDate) - new Date(b.startDate))[0], []);
  const [countdown, setCountdown] = useState(() => getCountdown(nextBatch.startDate));
  const [mode, setMode] = useState("All");

  usePageMeta(
    "Batches | demo 2 Batch Schedule",
    "Find morning, afternoon, evening, weekend, online, and crash course batches at demo 2.",
  );

  useEffect(() => {
    const interval = window.setInterval(() => setCountdown(getCountdown(nextBatch.startDate)), 1000);
    return () => window.clearInterval(interval);
  }, [nextBatch.startDate]);

  const filteredBatches = useMemo(
    () => batches.filter((batch) => mode === "All" || batch.mode.includes(mode)),
    [mode],
  );

  return (
    <>
      <PageHero
        eyebrow="Batches"
        title="Find the Right Batch for Your Schedule"
        description="Choose from morning, afternoon, evening, weekend, online live, and crash course batches at demo 2."
      />

      <section className="section-pad">
        <div className="mx-auto mb-10 grid max-w-7xl gap-5 lg:grid-cols-[.8fr_1.2fr]">
          <div className="premium-card p-7">
            <p className="eyebrow">Limited seats available</p>
            <h2 className="section-title">Next batch starts soon.</h2>
            <p className="mt-4 text-sm leading-7 text-white/66">
              The nearest demo 2 batch is {nextBatch.batchName} for {nextBatch.course}.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-4">
            {[
              ["Days", countdown.days],
              ["Hours", countdown.hours],
              ["Minutes", countdown.minutes],
              ["Seconds", countdown.seconds],
            ].map(([label, value]) => (
              <div key={label} className="premium-card p-6 text-center">
                <p className="text-4xl font-black text-gradient">{String(value).padStart(2, "0")}</p>
                <p className="mt-2 text-sm text-white/56">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <SectionHeading
          eyebrow="Batch Schedule"
          title="Upcoming demo 2 Batches"
          description="Reserve your seat early to get the preferred course, mode, and timing."
        />
        <div className="mx-auto mb-8 flex max-w-7xl flex-wrap justify-center gap-2">
          {["All", "Offline", "Online", "Hybrid"].map((item) => (
            <button
              type="button"
              key={item}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                mode === item ? "border-aqua/35 bg-aqua/15 text-aqua" : "border-white/10 bg-white/[0.055] text-white/62 hover:text-white"
              }`}
              onClick={() => setMode(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredBatches.map((batch, index) => (
            <BatchCard key={`${batch.batchName}-${batch.course}`} batch={batch} index={index} />
          ))}
        </div>
      </section>

      <CTASection title="Reserve a demo 2 Seat Today" description="Seats are limited by batch so faculty can provide attention, feedback, and doubt support." />
    </>
  );
}
