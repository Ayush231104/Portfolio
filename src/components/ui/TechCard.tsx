"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { TechItem } from "@/lib/data/tech-stack";

interface TechCardProps {
    item: TechItem;
    index: number;
}

export function TechCard({ item, index }: TechCardProps) {
    return (
        <motion.div
            className="group flex flex-col items-center rounded-2xl border border-border bg-card p-5 text-center shadow-sm transition-shadow duration-300 hover:border-accent/40 hover:shadow-accent/10 hover:shadow-lg"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
                duration: 0.4,
                ease: [0.25, 0.1, 0.25, 1],
                delay: index * 0.06,
            }}
            whileHover={{ scale: 1.04, y: -3 }}
        >
            {/* Icon container */}
            <div className="relative mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-surface p-2.5 transition-colors duration-200 group-hover:bg-elevated">
                <Image
                    src={item.icon}
                    alt={`${item.name} logo`}
                    width={40}
                    height={40}
                    className={`object-contain${item.invertOnDark ? " transition-[filter] icon-invert" : ""}`}
                    aria-hidden
                />
            </div>

            {/* Name */}
            <h3 className="text-sm font-semibold text-foreground transition-colors duration-150 group-hover:text-accent">
                {item.name}
            </h3>

            {/* Description */}
            <p className="mt-1 text-xs leading-relaxed text-muted">
                {item.description}
            </p>
        </motion.div>
    );
}
