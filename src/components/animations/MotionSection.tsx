"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { fadeUp, transitionMedium } from "@/lib/animations/variants";

interface MotionSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  "aria-labelledby"?: string;
}

export function MotionSection({
  children,
  className = "",
  id,
  "aria-labelledby": ariaLabelledby,
}: MotionSectionProps) {
  return (
    <motion.section
      id={id}
      className={className}
      aria-labelledby={ariaLabelledby}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      transition={transitionMedium}
    >
      {children}
    </motion.section>
  );
}
