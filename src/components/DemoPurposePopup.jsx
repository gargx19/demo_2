import { AnimatePresence, motion, useMotionValue, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Code2,
  Globe2,
  Instagram,
  MessageCircle,
  Rocket,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { premiumEase } from "../lib/animations";

const socialLinks = {
  whatsapp: "https://wa.me/919115116400",
  instagram: "https://www.instagram.com/gargx_19/",
};

const slideVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 90 : -90,
    rotateY: direction > 0 ? -14 : 14,
    scale: 0.96,
    filter: "blur(12px)",
  }),
  center: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.72, ease: premiumEase },
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? -90 : 90,
    rotateY: direction > 0 ? 14 : -14,
    scale: 0.96,
    filter: "blur(10px)",
    transition: { duration: 0.42, ease: premiumEase },
  }),
};

function PopupParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: 24 }).map((_, index) => (
        <motion.span
          key={index}
          className="absolute h-1.5 w-1.5 rounded-full bg-aqua/60 shadow-[0_0_18px_rgba(41,231,255,.75)]"
          style={{
            left: `${(index * 29) % 100}%`,
            top: `${(index * 47) % 100}%`,
          }}
          animate={{ y: [0, -34, 0], opacity: [0.2, 0.78, 0.2], scale: [0.8, 1.3, 0.8] }}
          transition={{ duration: 5 + (index % 5), delay: index * 0.08, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function WhatsAppIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 3.2C9.05 3.2 3.4 8.7 3.4 15.47c0 2.27.65 4.48 1.88 6.4L3.2 28.8l7.16-1.98A12.8 12.8 0 0 0 16 28c6.95 0 12.6-5.5 12.6-12.53S22.95 3.2 16 3.2Z"
        fill="currentColor"
        opacity="0.22"
      />
      <path
        d="M22.84 18.9c-.37-.18-2.18-1.06-2.52-1.18-.34-.12-.59-.18-.84.18-.24.36-.96 1.18-1.18 1.42-.22.24-.43.27-.8.09-.37-.18-1.56-.56-2.96-1.78-1.1-.96-1.83-2.15-2.05-2.51-.22-.36-.02-.55.16-.73.17-.16.37-.43.56-.64.18-.21.24-.36.37-.61.12-.24.06-.46-.03-.64-.09-.18-.84-1.98-1.15-2.71-.3-.7-.61-.61-.84-.62h-.72c-.24 0-.64.09-.98.46-.34.36-1.29 1.24-1.29 3.02s1.32 3.51 1.5 3.75c.18.24 2.6 3.9 6.3 5.47.88.37 1.57.59 2.1.76.88.27 1.69.23 2.32.14.71-.1 2.18-.88 2.49-1.73.31-.85.31-1.58.22-1.73-.09-.15-.34-.24-.71-.42Z"
        fill="currentColor"
      />
    </svg>
  );
}

function FloatingCube() {
  return (
    <motion.div
      className="relative mx-auto mt-6 h-28 w-28 [transform-style:preserve-3d] sm:mt-9 sm:h-40 sm:w-40"
      animate={{ rotateX: [0, 13, 0], rotateY: [0, -18, 0], y: [0, -10, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      <div className="absolute inset-3 rounded-[24px] border border-aqua/35 bg-aqua/10 shadow-glow backdrop-blur-xl sm:inset-4 sm:rounded-[32px]" />
      <div className="absolute inset-0 rounded-[30px] border border-aureate/25 bg-gradient-to-br from-white/16 via-aqua/8 to-coral/12 shadow-[0_32px_80px_rgba(41,231,255,.22)] sm:rounded-[38px]" />
      <div className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[20px] border border-white/15 bg-black/24 text-aqua sm:h-20 sm:w-20 sm:rounded-[26px]">
        <Code2 className="h-7 w-7 sm:h-9 sm:w-9" />
      </div>
    </motion.div>
  );
}

function SlideOne() {
  return (
    <div className="grid h-full min-h-0 place-items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: premiumEase }}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-aqua/30 bg-aqua/10 px-3 py-1.5 text-[0.68rem] font-black uppercase tracking-[0.16em] text-aqua shadow-glow sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.22em]">
          <Sparkles size={15} /> demo notice
        </span>
        <h2 className="mt-5 max-w-2xl text-3xl font-black leading-tight text-white sm:mt-8 sm:text-6xl">
          This website is just for demo purpose.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/62 sm:mt-5 sm:text-base sm:leading-7">
          Take a quick guided look, then decide whether you want a premium website experience like this.
        </p>
        <FloatingCube />
      </motion.div>
    </div>
  );
}

function SlideTwo() {
  return (
    <div className="grid h-full min-h-0 place-items-center text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: premiumEase }}>
        <span className="inline-flex items-center gap-2 rounded-full border border-aureate/30 bg-aureate/10 px-3 py-1.5 text-[0.68rem] font-black uppercase tracking-[0.16em] text-aureate shadow-gold sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.22em]">
          <MessageCircle size={15} /> contact
        </span>
        <h2 className="mt-5 text-3xl font-black leading-tight text-white sm:mt-8 sm:text-6xl">
          If you liked the website, contact us.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/62 sm:mt-5 sm:text-base sm:leading-7">
          Connect through your preferred social channel. No numbers or usernames are shown here, just clean premium icon actions.
        </p>
        <motion.div
          className="mt-7 flex justify-center gap-4 sm:mt-10 sm:gap-5"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.14, delayChildren: 0.16 } },
          }}
        >
          {[
            {
              href: socialLinks.whatsapp,
              label: "Contact on WhatsApp",
              icon: <WhatsAppIcon />,
              tone: "text-mint border-mint/35 bg-mint/12 hover:bg-mint/20",
            },
            {
              href: socialLinks.instagram,
              label: "Open Instagram",
              icon: <Instagram size={32} />,
              tone: "text-coral border-coral/35 bg-coral/12 hover:bg-coral/20",
            },
          ].map((button) => (
            <motion.a
              key={button.label}
              href={button.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={button.label}
              className={`relative grid h-16 w-16 place-items-center rounded-[22px] border shadow-glow backdrop-blur-xl transition sm:h-20 sm:w-20 sm:rounded-[28px] ${button.tone}`}
              variants={{
                hidden: { opacity: 0, scale: 0.76, y: 24 },
                show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.62, ease: premiumEase } },
              }}
              whileHover={{ y: -8, scale: 1.07, rotate: 3 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="absolute inset-0 rounded-[22px] border border-current opacity-20 animate-ping sm:rounded-[28px]" />
              {button.icon}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

function PamphletShowcase() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useTransform(x, [-180, 180], [-3.5, 3.5]);
  const rotateX = useTransform(y, [-180, 180], [3.5, -3.5]);

  const packages = [
    ["Starter", "Up to 5 pages", "₹9,999"],
    ["Business", "Up to 10 pages", "₹14,999"],
    ["Custom", "Feature based", "Quote Based"],
  ];
  const services = ["Modern UI/UX", "Responsive Design", "SEO-ready Pages", "Smooth Animations"];
  const process = ["Discuss goal", "Design UI", "Develop site", "Launch"];

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  };

  const resetTilt = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="relative mx-auto w-full max-w-[680px] [perspective:1200px]">
      <motion.div
        className="popup-pamphlet-frame relative mx-auto overflow-hidden rounded-[20px] border border-aqua/35 bg-gradient-to-br from-aqua/24 via-white/10 to-coral/18 p-[1px] shadow-[0_26px_78px_rgba(41,231,255,.22)] sm:rounded-[26px]"
        style={{ rotateX, rotateY }}
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: [0, -6, 0], scale: 1 }}
        transition={{ opacity: { duration: 0.55, ease: premiumEase }, scale: { duration: 0.62, ease: premiumEase }, y: { duration: 5.8, repeat: Infinity, ease: "easeInOut" } }}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
      >
        <div className="popup-shine absolute inset-0 z-20" aria-hidden="true" />
        <div className="relative overflow-hidden rounded-[19px] bg-[#07111f] p-2.5 sm:rounded-[25px] sm:p-4">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(41,231,255,.24),transparent_34%),radial-gradient(circle_at_86%_10%,rgba(247,201,72,.16),transparent_26%),radial-gradient(circle_at_72%_92%,rgba(255,107,138,.18),transparent_34%),linear-gradient(135deg,rgba(70,103,255,.14),rgba(255,255,255,.03))]" />
          <div className="relative grid gap-2 sm:gap-3">
            <div className="flex items-center justify-between gap-2 rounded-[16px] border border-white/12 bg-black/22 p-2.5 text-left sm:gap-3 sm:rounded-[20px] sm:p-3">
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-aqua/30 bg-aqua/10 text-aqua sm:h-10 sm:w-10 sm:rounded-2xl">
                  <Globe2 className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.56rem] font-black uppercase tracking-[0.16em] text-aqua sm:text-[0.68rem] sm:tracking-[0.2em]">KRISH GARG</p>
                  <h3 className="text-sm font-black leading-tight text-white sm:text-lg">Web Developer</h3>
                </div>
              </div>
              <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-coral/25 bg-coral/10 px-2.5 py-1.5 text-[0.62rem] font-black text-white sm:px-3 sm:py-2 sm:text-xs">
                +91 91151 16400
              </span>
            </div>

            <div className="grid gap-2 lg:grid-cols-[1.04fr_.96fr] lg:gap-3">
              <div className="rounded-[18px] border border-white/12 bg-white/[0.055] p-3 text-left sm:rounded-[20px] sm:p-4">
                <p className="text-[0.58rem] font-black uppercase tracking-[0.16em] text-aureate sm:text-[0.68rem] sm:tracking-[0.2em]">Professional Website Services</p>
                <h4 className="mt-2 text-xl font-black leading-tight text-white sm:mt-3 sm:text-3xl">
                  Premium websites for modern brands.
                </h4>
                <p className="mt-3 hidden text-xs leading-6 text-white/66 sm:block">
                  Modern, fast, and responsive websites that help your business grow online.
                </p>
                <div className="mt-2 rounded-2xl border border-aqua/20 bg-aqua/10 px-2.5 py-2 sm:mt-3 sm:px-3">
                  <p className="text-[0.56rem] font-black uppercase tracking-[0.14em] text-aqua sm:text-[0.62rem] sm:tracking-[0.16em]">Affordable Pricing</p>
                  <p className="mt-1 text-xs font-black text-white sm:text-sm">
                    Starting from <span className="text-gradient">₹10,000*</span>
                  </p>
                </div>
                <div className="mt-3 hidden grid-cols-2 gap-2 sm:mt-4 sm:grid">
                  {services.map((item) => (
                    <span key={item} className="flex items-center gap-1.5 rounded-2xl border border-white/10 bg-black/20 px-2 py-2 text-[0.66rem] font-bold leading-tight text-white/76 sm:gap-2 sm:px-3 sm:py-2.5 sm:text-xs">
                      <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-mint sm:h-[15px] sm:w-[15px]" /> {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid gap-2 sm:gap-3">
                <div className="grid grid-cols-3 gap-2">
                  {packages.map(([name, detail, price], index) => (
                    <motion.div
                      key={name}
                      className={`rounded-[16px] border p-2.5 text-left sm:rounded-[18px] sm:p-3 ${index === 1 ? "border-aureate/40 bg-aureate/14 shadow-[0_18px_50px_rgba(247,201,72,.14)]" : "border-white/10 bg-white/[0.055]"}`}
                      animate={{ y: [0, index % 2 ? 4 : -4, 0] }}
                      transition={{ duration: 4.2 + index * 0.3, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <p className="text-[0.56rem] font-black uppercase tracking-[0.13em] text-white/50 sm:text-[0.62rem] sm:tracking-[0.16em]">{name}</p>
                      <p className="mt-1.5 min-h-7 text-[0.62rem] leading-4 text-white/64 sm:mt-2 sm:min-h-8 sm:text-[0.7rem]">{detail}</p>
                      <p
                        className={`mt-2 font-black leading-tight text-gradient ${
                          price === "Quote Based" ? "text-[0.58rem] uppercase tracking-[0.07em] sm:text-[0.68rem] sm:tracking-[0.08em]" : "whitespace-nowrap text-xs sm:text-sm"
                        }`}
                      >
                        {price}
                      </p>
                    </motion.div>
                  ))}
                </div>

                <div className="hidden rounded-[18px] border border-white/10 bg-black/20 p-2.5 text-left sm:block sm:rounded-[20px] sm:p-3">
                  <p className="text-[0.58rem] font-black uppercase tracking-[0.16em] text-aqua sm:text-[0.68rem] sm:tracking-[0.2em]">Development Process</p>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-3">
                    {process.map((step, index) => (
                      <div key={step} className="flex items-center gap-2 sm:gap-3">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-aqua/25 bg-aqua/10 text-[0.65rem] font-black text-aqua sm:h-7 sm:w-7 sm:text-xs">
                          {index + 1}
                        </span>
                        <span className="text-[0.68rem] font-semibold leading-tight text-white/72 sm:text-xs">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </motion.div>
      <div className="mx-auto mt-4 hidden h-5 w-2/3 rounded-full bg-aqua/18 blur-2xl sm:block" aria-hidden="true" />
    </div>
  );
}

function SlideThree() {
  return (
    <div className="flex h-full min-h-0 flex-col py-0 text-center">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: premiumEase }}>
        <span className="inline-flex items-center gap-2 rounded-full border border-aqua/30 bg-aqua/10 px-3 py-1.5 text-[0.62rem] font-black uppercase tracking-[0.16em] text-aqua shadow-glow sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.22em]">
          <Rocket size={15} /> premium service showcase
        </span>
        <h2 className="mt-2 text-xl font-black leading-tight text-white sm:mt-3 sm:text-3xl">Premium Website Services</h2>
      </motion.div>
      <div className="mt-3 min-h-0 flex-1 sm:mt-4">
        <PamphletShowcase />
      </div>
    </div>
  );
}

export default function DemoPurposePopup({ active = true }) {
  // Intentionally no localStorage/sessionStorage: this popup must restart at slide 1 on every page load.
  const [isOpen, setIsOpen] = useState(true);
  const [[currentSlide, direction], setSlideState] = useState([0, 1]);
  const modalRef = useRef(null);

  const goToSlide = (nextSlide) => {
    setSlideState(([current]) => [nextSlide, nextSlide > current ? 1 : -1]);
  };

  const nextSlide = () => goToSlide(Math.min(currentSlide + 1, 2));
  const prevSlide = () => goToSlide(Math.max(currentSlide - 1, 0));

  // The close control is only rendered on slide 3, so slides 1 and 2 remain mandatory.
  const closePopup = () => setIsOpen(false);

  useEffect(() => {
    if (!active || !isOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [active, isOpen]);

  useEffect(() => {
    if (active && isOpen) modalRef.current?.focus();
  }, [active, isOpen, currentSlide]);

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      return;
    }
    if (event.key === "ArrowRight" && currentSlide < 2) nextSlide();
    if (event.key === "ArrowLeft" && currentSlide > 0) prevSlide();
  };

  if (!active) return null;

  const slides = [<SlideOne />, <SlideTwo />, <SlideThree />];
  const slidePanelPadding = currentSlide === 2 ? "py-3 sm:py-5" : "py-5 sm:py-9";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[120] flex h-[100dvh] items-center justify-center overflow-hidden bg-ink/84 p-2 backdrop-blur-2xl sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Demo purpose popup"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onKeyDown={handleKeyDown}
        >
          <PopupParticles />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(41,231,255,.22),transparent_32%),radial-gradient(circle_at_82%_16%,rgba(168,85,247,.2),transparent_30%),radial-gradient(circle_at_50%_90%,rgba(247,201,72,.12),transparent_32%)]" aria-hidden="true" />
          {currentSlide === 2 && (
            <motion.button
              type="button"
              className="fixed right-3 top-3 z-[140] grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 text-white shadow-glow backdrop-blur-xl transition hover:border-coral/40 hover:bg-coral/12 hover:text-coral sm:right-5 sm:top-5 sm:h-12 sm:w-12"
              onPointerDown={(event) => {
                event.preventDefault();
                closePopup();
              }}
              onClick={closePopup}
              aria-label="Close popup"
              whileHover={{ rotate: 90, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
            >
              <X size={21} />
            </motion.button>
          )}
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            className="relative max-h-[calc(100dvh-1rem)] w-[min(94vw,900px)] rounded-[24px] border border-aqua/20 bg-white/[0.07] p-2 shadow-[0_40px_140px_rgba(0,0,0,.65),0_0_90px_rgba(41,231,255,.18)] outline-none backdrop-blur-2xl sm:w-[min(92vw,900px)] sm:rounded-[32px] sm:p-7"
            initial={{ opacity: 0, y: 36, scale: 0.92, rotateX: 8 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.72, ease: premiumEase }}
          >
            <div className="pointer-events-none absolute inset-0 rounded-[24px] border border-white/10 sm:rounded-[32px]" />
            <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-aqua to-transparent" />

            <div
              className={`relative h-[min(620px,calc(100dvh-6.25rem))] overflow-hidden rounded-[20px] border border-white/10 bg-black/20 px-3 sm:h-[min(520px,calc(100dvh-8.5rem))] sm:rounded-[24px] sm:px-8 ${slidePanelPadding}`}
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentSlide}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="relative h-full min-h-0"
                >
                  {slides[currentSlide]}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-3 flex items-center justify-between gap-4 sm:mt-5">
              <div className="flex gap-2" aria-label="Popup progress">
                {[0, 1, 2].map((item) => (
                  <span
                    key={item}
                    className={`h-2 rounded-full transition-all ${item === currentSlide ? "w-9 bg-aqua shadow-glow" : "w-2 bg-white/22"}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-3">
                {currentSlide > 0 && (
                  <motion.button
                    type="button"
                    className="popup-arrow"
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    whileHover={{ x: -3, scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                  >
                    <ArrowLeft size={22} />
                  </motion.button>
                )}
                {currentSlide < 2 && (
                  <motion.button
                    type="button"
                    className="popup-arrow"
                    onClick={nextSlide}
                    aria-label="Next slide"
                    whileHover={{ x: 3, scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                  >
                    <ArrowRight size={22} />
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
