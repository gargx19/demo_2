export const premiumEase = [0.16, 1, 0.3, 1];

export const pageTransition = {
  initial: { opacity: 0, y: 24, scale: 0.985, filter: "blur(10px)" },
  animate: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
  exit: { opacity: 0, y: -14, scale: 0.99, filter: "blur(8px)" },
  transition: { duration: 0.55, ease: premiumEase },
};

export const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.75, ease: premiumEase } },
};

export const fadeDown = {
  hidden: { opacity: 0, y: -18, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: premiumEase } },
};

export const fadeLeft = {
  hidden: { opacity: 0, x: 32, filter: "blur(8px)" },
  show: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: premiumEase } },
};

export const fadeRight = {
  hidden: { opacity: 0, x: -32, filter: "blur(8px)" },
  show: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: premiumEase } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94, filter: "blur(8px)" },
  show: { opacity: 1, scale: 1, filter: "blur(0px)", transition: { duration: 0.7, ease: premiumEase } },
};

export const cardHover = {
  y: -10,
  rotateX: 1.5,
  rotateY: -1.5,
  transition: { type: "spring", stiffness: 180, damping: 18 },
};

export const buttonHover = {
  y: -3,
  scale: 1.02,
  transition: { type: "spring", stiffness: 260, damping: 18 },
};

export const floatingAnimation = {
  y: [0, -10, 0],
  transition: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
};

export const glowPulse = {
  boxShadow: [
    "0 0 22px rgba(41, 231, 255, 0.12)",
    "0 0 46px rgba(247, 201, 72, 0.2)",
    "0 0 22px rgba(41, 231, 255, 0.12)",
  ],
  transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
};
