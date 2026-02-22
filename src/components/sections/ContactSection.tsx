"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout";
import { ContactForm } from "@/components/contact";
import { siteConfig } from "@/lib/data/site";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-[10px] sm:scroll-mt-[18px] py-24 lg:py-32"
      aria-labelledby="contact-heading">
      <Container>
        <div className="mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h2 id="contact-heading" className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Get In Touch
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Open to full-stack roles, freelance projects, and interesting collaborations.
            </p>
          </motion.div>
          <motion.div
            className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
          >
            <ContactForm emailFallback={siteConfig.email} />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
