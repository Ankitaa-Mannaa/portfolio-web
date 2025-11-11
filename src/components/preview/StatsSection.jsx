import React from "react";
import { motion } from "framer-motion";

export default function StatsSection({ stats }) {
  if (!stats?.length) return null;

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
      {stats.map((s, i) => (
        <motion.div
          key={i}
          custom={i}
          initial="hidden"
          animate="visible"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={itemVariants}
          className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow"
        >
          <motion.p
            className="text-5xl font-extrabold text-purple-600"
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            {s.value}
          </motion.p>
          <p className="text-gray-600 text-xl font-medium mt-2">{s.label}</p>
        </motion.div>
      ))}
    </section>
  );
}
