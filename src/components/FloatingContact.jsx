import { MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function FloatingContact() {
  return (
    <>
      <div className="fixed bottom-8 right-6 z-40 hidden gap-3 sm:grid">
        <a
          href="https://wa.me/919876543210"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-mint/35 bg-mint/15 text-mint shadow-glow backdrop-blur-xl transition hover:-translate-y-1 hover:bg-mint/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-mint"
          aria-label="Contact demo 2 on WhatsApp"
        >
          <MessageCircle size={22} />
        </a>
        <a
          href="tel:+919876543210"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-aqua/35 bg-aqua/15 text-aqua shadow-glow backdrop-blur-xl transition hover:-translate-y-1 hover:bg-aqua/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-aqua"
          aria-label="Call demo 2"
        >
          <Phone size={22} />
        </a>
      </div>
      <div className="fixed inset-x-4 bottom-4 z-40 grid grid-cols-[1fr_auto_auto] gap-2 sm:hidden">
        <Link
          to="/admission"
          className="flex min-h-12 items-center justify-center rounded-lg bg-gradient-to-r from-aqua via-royal to-coral px-5 py-3 text-sm font-black text-white shadow-glow"
        >
          Apply Now
        </Link>
        <a
          href="https://wa.me/919876543210"
          className="flex h-12 w-12 items-center justify-center rounded-lg border border-mint/35 bg-mint/15 text-mint shadow-glow backdrop-blur-xl"
          aria-label="Contact demo 2 on WhatsApp"
        >
          <MessageCircle size={21} />
        </a>
        <a
          href="tel:+919876543210"
          className="flex h-12 w-12 items-center justify-center rounded-lg border border-aqua/35 bg-aqua/15 text-aqua shadow-glow backdrop-blur-xl"
          aria-label="Call demo 2"
        >
          <Phone size={21} />
        </a>
      </div>
    </>
  );
}
