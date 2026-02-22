import { type ReactNode } from "react";
import { Container } from "./Container";

interface PageLayoutProps {
  children: ReactNode;
  /** Optional page title (h1) */
  title?: string;
  /** Optional short description below title */
  description?: string;
  /** Extra class on the outer wrapper (padding is already applied) */
  className?: string;
}

/**
 * Standard page wrapper: consistent vertical padding, optional page header.
 * Use for all non-home pages. Root layout already provides <main>.
 */
export function PageLayout({
  children,
  title,
  description,
  className = "",
}: PageLayoutProps) {
  return (
    <div className={`py-12 lg:py-16 ${className}`}>
      <Container>
        {(title ?? description) && (
          <header className="mb-12 max-w-2xl">
            {title && (
              <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
                {title}
              </h1>
            )}
            {description && (
              <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
                {description}
              </p>
            )}
          </header>
        )}
        {children}
      </Container>
    </div>
  );
}
