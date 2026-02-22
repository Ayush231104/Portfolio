"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { fadeIn, transitionFast } from "@/lib/animations/variants";

interface MotionCardProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}

export function MotionCard({
  children,
  className = "",
  as: Component = "div",
}: MotionCardProps) {
  const MotionComponent = motion[Component] as typeof motion.div;

  return (
    <MotionComponent
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-20px" }}
      variants={fadeIn}
      transition={transitionFast}
      whileHover={{ y: -4, transition: transitionFast }}
    >
      {children}
    </MotionComponent>
  );
}
