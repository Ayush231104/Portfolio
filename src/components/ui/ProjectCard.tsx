"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export interface ProjectCardProps {
    title: string;
    description: string;
    imageSrc: string;
    alt: string;
    techStack: string[];
    href: string;
    githubUrl?: string;
    demoUrl?: string;
    index?: number;
}

/* ── Animation variants ───────────────────────────── */
const container = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.07, delayChildren: 0.05 },
    },
};

const item = {
    hidden: { opacity: 0, y: 12 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: [0.25, 0.1, 0.25, 1] },
    },
};

export function ProjectCard({
    title,
    description,
    imageSrc,
    alt,
    techStack,
    href,
    githubUrl,
    demoUrl,
    index = 0,
}: ProjectCardProps) {
    return (
        <motion.article
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-48px" }}
            variants={container}
            custom={index}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
        >
            {/* ── Header: title + demo icon ─────────────── */}
            <motion.div variants={item} className="flex items-start justify-between gap-3 px-5 pt-5">
                <Link href={href} className="flex-1 min-w-0">
                    <h3 className="truncate text-base font-bold leading-snug text-foreground transition-colors duration-150 group-hover:text-accent">
                        {title}
                    </h3>
                </Link>
                {demoUrl && (
                    <a
                        href={demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${title} live demo`}
                        className="mt-0.5 shrink-0 text-muted transition-colors hover:text-accent"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                    </a>
                )}
            </motion.div>

            {/* ── Description ───────────────────────────── */}
            <motion.p variants={item} className="mt-2 line-clamp-2 px-5 text-sm leading-relaxed text-muted">
                {description}
            </motion.p>

            {/* ── Image (16:9, locked aspect ratio) ─────── */}
            <motion.div variants={item} className="mt-4 px-5">
                <Link href={href} tabIndex={-1} aria-hidden>
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-elevated">
                        {imageSrc ? (
                            <Image
                                src={imageSrc}
                                alt={alt}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            />
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-subtle text-sm select-none">
                                No preview
                            </div>
                        )}
                    </div>
                </Link>
            </motion.div>

            {/* ── Tech chips ────────────────────────────── */}
            <motion.div variants={item} className="mt-4 flex flex-wrap gap-1.5 px-5">
                {techStack.slice(0, 5).map((tech) => (
                    <span
                        key={tech}
                        className="rounded-md border border-border bg-elevated px-2 py-0.5 text-xs font-medium text-muted transition-colors duration-150 hover:border-accent/50 hover:text-accent"
                    >
                        {tech}
                    </span>
                ))}
            </motion.div>

            {/* ── CTA links ─────────────────────────────── */}
            <motion.div variants={item} className="mt-5 flex items-center gap-3 px-5 pb-5">
                {githubUrl && (
                    <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-border-strong hover:bg-elevated hover:text-foreground"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                        </svg>
                        Code
                    </a>
                )}
                {demoUrl && (
                    <a
                        href={demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-accent-fg shadow shadow-accent/20 transition-colors hover:bg-accent-hover"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        Live Demo
                    </a>
                )}
            </motion.div>
        </motion.article>
    );
}
