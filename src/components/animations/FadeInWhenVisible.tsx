"use client";
import { motion } from "framer-motion";

export default function FadeInWhenVisible({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={false} // Don't reset to hidden each time
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.2 }}
    >
      {children}
    </motion.div>

  );
}
