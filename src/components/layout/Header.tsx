"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "./Container";
import { ThemeToggle } from "@/components/theme";
import { siteConfig } from "@/lib/data/site";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#tech-stack", label: "Tech" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/90 backdrop-blur-md">
      <Container>
        <div className="flex h-14 items-center justify-between sm:h-16">

          {/* Logo */}
          <Link href="/" onClick={closeMobile} className="group flex items-center gap-2">
            <span className="text-base font-bold tracking-tight text-foreground transition-colors group-hover:text-accent">
              {siteConfig.name}
            </span>
            <span className="hidden rounded-full bg-accent-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-accent sm:inline">
              Dev
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-6 md:flex">
            <nav className="flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map(({ href, label }) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-150 ${isActive ? "text-accent" : "text-muted hover:text-foreground"
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        className="absolute inset-0 rounded-md bg-accent-muted"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                    <span className="relative">{label}</span>
                  </Link>
                );
              })}
            </nav>
            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-accent/40 bg-accent-muted px-3.5 py-1.5 text-xs font-semibold text-accent transition-colors hover:border-accent/70 hover:bg-accent-muted/80"
            >
              Resume
            </a>
            <ThemeToggle />
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-border-strong hover:bg-elevated hover:text-foreground"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                {mobileOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-label="Mobile menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="overflow-hidden border-t border-border md:hidden"
            >
              <nav className="grid gap-1 py-3">
                {navLinks.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={closeMobile}
                    className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${pathname === href
                        ? "bg-accent-muted text-accent"
                        : "text-muted hover:bg-elevated hover:text-foreground"
                      }`}
                  >
                    {label}
                  </Link>
                ))}
                <a
                  href={siteConfig.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobile}
                  className="mx-1 mt-1 rounded-lg border border-accent/40 bg-accent-muted px-4 py-2.5 text-sm font-semibold text-accent"
                >
                  Download Resume
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </header>
  );
}
