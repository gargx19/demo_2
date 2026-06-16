import { AnimatePresence, motion } from "framer-motion";
import { Gift, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ExitIntentCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    const onMouseLeave = (event) => {
      if (event.clientY <= 4) setVisible(true);
    };

    document.addEventListener("mouseleave", onMouseLeave);
    return () => {
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [dismissed]);

  const close = () => {
    setDismissed(true);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        <motion.div
          className="fixed bottom-5 left-5 z-40 hidden max-w-sm rounded-lg border border-aureate/25 bg-night/90 p-5 shadow-gold backdrop-blur-xl md:block"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.96 }}
        >
          <button type="button" className="absolute right-3 top-3 text-white/50 hover:text-white" onClick={close} aria-label="Dismiss offer">
            <X size={18} />
          </button>
          <div className="flex gap-4 pr-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-aureate/30 bg-aureate/10 text-aureate">
              <Gift size={21} />
            </div>
            <div>
              <p className="font-bold text-white">Leaving already?</p>
              <p className="mt-2 text-sm leading-6 text-white/62">
                Book a free demo class at demo 2 and get a counselor callback.
              </p>
              <Link className="btn-small btn-small-primary mt-4" to="/admission" onClick={close}>
                Book Demo Class
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
