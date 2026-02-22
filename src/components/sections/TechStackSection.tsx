"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout";
import { TechCard } from "@/components/ui/TechCard";
import { techStack } from "@/lib/data/tech-stack";

export function TechStackSection() {
  return (
    <section
      id="tech-stack"
      className="scroll-mt-[10px] sm:scroll-mt-[18px] py-24 lg:py-32"
      aria-labelledby="tech-stack-heading"
    >
      <Container>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <h2
            id="tech-stack-heading"
            className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            Tech Stack
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Technologies I use to build fast, scalable, and production-ready applications.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {techStack.map((item, index) => (
            <TechCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
