"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations/variants";

interface HeroContentProps {
  title: string;
  shortBio: string;
  name: string;
  profileImagePath?: string | null; // kept for backwards compat, not rendered
}

const transitionHero = {
  duration: 0.5,
  ease: [0.25, 0.1, 0.25, 1] as const,
};

const staggerHero = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemFadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: transitionHero },
};

export function HeroContent({ title, shortBio, name }: HeroContentProps) {
  return (
    <motion.div
      className="mx-auto flex max-w-3xl flex-col items-center text-center"
      variants={staggerHero}
      initial="hidden"
      animate="visible"
    >
      {/* Status badge */}
      <motion.div variants={itemFadeUp}>
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
          </span>
          Available for Work
        </span>
      </motion.div>

      {/* Main title */}
      <motion.h1
        id="hero-heading"
        className="mt-6 text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl"
        variants={itemFadeUp}
      >
        <span className="bg-gradient-to-br from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
          {title}
        </span>
      </motion.h1>

      {/* Name */}
      <motion.p
        className="mt-3 text-xl font-semibold text-indigo-400 sm:text-2xl"
        variants={itemFadeUp}
      >
        {name}
      </motion.p>

      {/* Bio */}
      <motion.p
        className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        variants={itemFadeUp}
      >
        {shortBio}
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
        variants={itemFadeUp}
      >
        <motion.a
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-colors duration-200 hover:bg-indigo-500"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          View Projects
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </motion.a>

        <motion.a
          href="/#contact"
          className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800/60 px-7 py-3 text-sm font-semibold text-zinc-200 backdrop-blur-sm transition-colors duration-200 hover:border-zinc-500 hover:bg-zinc-700/60"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          Contact Me
        </motion.a>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="mt-16 flex flex-col items-center gap-1 text-zinc-600"
        variants={itemFadeUp}
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>
    </motion.div>
  );
}
