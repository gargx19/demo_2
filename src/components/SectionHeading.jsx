import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, description, align = "center" }) {
  const isLeft = align === "left";

  return (
    <motion.div
      className={`mx-auto mb-10 max-w-3xl ${isLeft ? "text-left" : "text-center"}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-copy">{description}</p>}
    </motion.div>
  );
}
