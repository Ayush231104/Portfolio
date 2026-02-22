"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { siteConfig } from "@/lib/data/site";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: i * 0.1 },
  }),
};

const stats = [
  { label: "Projects Shipped", value: "3+" },
  { label: "Technologies", value: "12+" },
  { label: "Focus", value: "Full‑Stack" },
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-[10px] sm:scroll-mt-[18px] py-24 lg:py-32"
      aria-labelledby="about-heading">
      <Container>
        <div className="mx-auto max-w-4xl">
          <motion.div custom={0} variants={fadeUp} initial="hidden" whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}>
            <h2 id="about-heading" className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              About Me
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              {siteConfig.shortBio}
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div className="mt-10 grid grid-cols-3 gap-4" custom={1} variants={fadeUp}
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}>
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-border bg-card p-5 text-center">
                <p className="text-2xl font-bold text-accent">{stat.value}</p>
                <p className="mt-1 text-xs text-subtle">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Cards */}
          <motion.div className="mt-10 grid gap-4 sm:grid-cols-3" custom={2} variants={fadeUp}
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-subtle">Skills</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                React, Next.js, Node.js, Express, MongoDB, TypeScript, Tailwind CSS, Socket.io
              </p>
              <div className="mt-4"><ArrowLink href="/#tech-stack">See full tech stack</ArrowLink></div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-subtle">Resume</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Looking for full-stack roles. Open to remote and on-site opportunities.
              </p>
              <a href={siteConfig.resumePath} target="_blank" rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover">
                Download PDF
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-subtle">Connect</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">Find my work and professional profile online.</p>
              <div className="mt-4 flex flex-col gap-2">
                <a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg>
                  GitHub
                </a>
                <a href={siteConfig.linkedInUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
