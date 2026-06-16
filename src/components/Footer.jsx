import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { navLinks } from "../data/siteData";

export default function Footer() {
  return (
    <motion.footer
      className="relative overflow-hidden border-t border-white/10 bg-black/26 px-4 py-12 sm:px-6 lg:px-8"
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-80px" }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua to-transparent" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(41,231,255,.12),transparent_28%),radial-gradient(circle_at_80%_70%,rgba(247,201,72,.1),transparent_26%)]" />
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_.8fr_.8fr_1fr]">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-aqua/25 bg-aqua/10 font-black text-aqua">
              d2
            </span>
            <span className="text-2xl font-black text-white">demo 2</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/62">
            demo 2 is a modern coaching institute built for academic clarity, competitive exam readiness, skill growth,
            and confident learning.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Linkedin].map((Icon, index) => (
              <a key={index} className="icon-btn" href="#" aria-label="Social media link">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="footer-title">Quick Links</h3>
          <div className="mt-5 grid gap-3">
            {navLinks.map((link) => (
              <Link key={link.href} className="footer-link" to={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="footer-title">Courses</h3>
          <div className="mt-5 grid gap-3">
            {["JEE Preparation", "NEET Preparation", "CUET Preparation", "Board Excellence", "Spoken English"].map(
              (item) => (
                <Link key={item} className="footer-link" to="/courses">
                  {item}
                </Link>
              ),
            )}
          </div>
        </div>

        <div>
          <h3 className="footer-title">Contact</h3>
          <div className="mt-5 grid gap-3 text-sm text-white/62">
            <span className="flex gap-3">
              <Phone size={17} className="shrink-0 text-aqua" /> +91 98765 43210
            </span>
            <span className="flex gap-3">
              <Mail size={17} className="shrink-0 text-aureate" /> info@demo2.com
            </span>
            <span className="flex gap-3">
              <MapPin size={17} className="shrink-0 text-coral" /> demo 2 Learning Campus, Education Street, India
            </span>
          </div>
          <form className="mt-6 flex gap-2" onSubmit={(event) => event.preventDefault()}>
            <input className="form-field min-w-0 flex-1" type="email" placeholder="Newsletter email" aria-label="Email" />
            <button type="submit" className="icon-btn !h-12 !w-12" aria-label="Subscribe">
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-sm text-white/48">
        © 2026 demo 2. All rights reserved. Demo website.
      </div>
    </motion.footer>
  );
}
