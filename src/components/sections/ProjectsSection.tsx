"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { projects } from "@/lib/data/projects";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="scroll-mt-[10px] sm:scroll-mt-[18px] py-24 lg:py-32"
      aria-labelledby="projects-heading"
    >
      <Container>
        {/* Section header */}
        <motion.div
          className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div>
            <h2
              id="projects-heading"
              className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              Projects
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
              Selected full-stack work — APIs, real-time systems, and deployments.
            </p>
          </div>
          <div className="mt-4 shrink-0 sm:mt-0">
            <ArrowLink href="https://github.com/Ayush231104" external>
              View all on GitHub
            </ArrowLink>
          </div>
        </motion.div>

        {/* Cards — each card manages its own entrance animation via whileInView */}
        <ul
          className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
          role="list"
        >
          {projects.map((project, index) => (
            <li key={project.slug}>
              <ProjectCard
                title={project.title}
                description={project.shortDescription}
                imageSrc={project.image ? `/images/${project.image}` : ""}
                alt={`${project.title} screenshot`}
                techStack={project.techStack}
                href={`/projects/${project.slug}`}
                githubUrl={project.githubUrl}
                demoUrl={project.demoUrl}
                index={index}
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
