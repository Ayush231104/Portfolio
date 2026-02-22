"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface ArrowLinkProps {
    href: string;
    children: React.ReactNode;
    external?: boolean;
    className?: string;
}

/**
 * Reusable link with an animated → arrow that slides right on hover.
 * Works for both internal Next.js routes and external URLs.
 */
export function ArrowLink({ href, children, external = false, className = "" }: ArrowLinkProps) {
    const linkClass = `group inline-flex items-center gap-1.5 font-medium text-indigo-400 transition-colors hover:text-indigo-300 ${className}`;

    const arrow = (
        <motion.span
            className="inline-block"
            initial={{ x: 0 }}
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            aria-hidden="true"
        >
            →
        </motion.span>
    );

    if (external) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
            >
                <motion.span className="inline-flex items-center gap-1.5" whileHover="hover">
                    {children}
                    <motion.span
                        className="inline-block"
                        variants={{ hover: { x: 5 } }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        aria-hidden="true"
                    >
                        →
                    </motion.span>
                </motion.span>
            </a>
        );
    }

    return (
        <motion.div className="inline-flex" whileHover="hover">
            <Link href={href} className={linkClass}>
                {children}
                <motion.span
                    className="inline-block"
                    variants={{ hover: { x: 5 } }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    aria-hidden="true"
                >
                    →
                </motion.span>
            </Link>
        </motion.div>
    );
}
