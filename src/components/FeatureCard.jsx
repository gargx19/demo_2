import { motion } from "framer-motion";

export default function FeatureCard({ feature, index = 0 }) {
  const Icon = feature.icon;

  return (
    <motion.article
      className="premium-card group h-full p-6"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      whileHover={{ y: -8 }}
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-aqua/25 bg-aqua/10 text-aqua transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
        <Icon size={24} />
      </div>
      <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
      <p className="mt-3 text-sm leading-6 text-white/66">{feature.description}</p>
    </motion.article>
  );
}
