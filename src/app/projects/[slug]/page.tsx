import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout";
import { getProjectBySlug } from "@/lib/data/projects";
import { projects } from "@/lib/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.shortDescription,
  };
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-8 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 backdrop-blur-sm sm:p-8 light:border-zinc-200 light:bg-zinc-50"
      aria-labelledby={`${id}-heading`}
    >
      <h2
        id={`${id}-heading`}
        className="text-xl font-semibold text-zinc-100 dark:text-zinc-100"
      >
        {title}
      </h2>
      <div className="mt-4 max-w-none text-zinc-400 dark:text-zinc-400">
        {children}
      </div>
    </section>
  );
}

function CodeBlock({ content }: { content: string }) {
  return (
    <pre className="mt-4 overflow-x-auto rounded-xl border border-zinc-700 bg-zinc-800/80 p-4 text-sm text-zinc-300">
      <code>{content}</code>
    </pre>
  );
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="py-12 lg:py-16">
      <Container>
        <header className="mb-10">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-400 transition-colors hover:text-indigo-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Projects
          </Link>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg text-zinc-400">
            {project.shortDescription}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-700"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              View Code
            </a>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 transition-colors hover:bg-indigo-500"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Live Demo
              </a>
            )}
          </div>
        </header>

        <div className="space-y-8">
          <Section id="problem" title="Problem">
            <p>{project.problem}</p>
          </Section>

          <Section id="solution" title="Solution">
            <p>{project.solution}</p>
          </Section>

          <Section id="tech-stack" title="Tech Stack">
            <ul className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <li key={tech}>
                  <span className="rounded-md bg-zinc-800 px-3 py-1 text-sm font-medium text-zinc-300 ring-1 ring-zinc-700">
                    {tech}
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          {project.architectureOverview && (
            <Section id="architecture" title="Architecture Overview">
              <pre className="whitespace-pre-wrap font-sans text-sm text-zinc-600 dark:text-zinc-400">
                {project.architectureOverview}
              </pre>
            </Section>
          )}

          {project.databaseSchema && (
            <Section id="database" title="Database Schema">
              <CodeBlock content={project.databaseSchema} />
            </Section>
          )}

          {project.apiRoutesExample && project.apiRoutesExample.length > 0 && (
            <Section id="api" title="API Routes Example">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Key endpoints and usage:
              </p>
              <ul className="mt-4 space-y-3">
                {project.apiRoutesExample.map((route, i) => (
                  <li
                    key={i}
                    className="rounded-xl border border-zinc-700 bg-zinc-800/50 p-3"
                  >
                    <span className="font-mono text-sm font-medium text-indigo-400">
                      {route.method} {route.path}
                    </span>
                    <p className="mt-1 text-sm text-zinc-400">
                      {route.description}
                    </p>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {project.deploymentNotes && (
            <Section id="deployment" title="Deployment Notes">
              <div className="whitespace-pre-wrap text-sm text-zinc-600 dark:text-zinc-400">
                {project.deploymentNotes.split("\n").map((line, i) => (
                  <p key={i} className="mt-1 first:mt-0">
                    {line}
                  </p>
                ))}
              </div>
            </Section>
          )}
        </div>
      </Container>
    </div>
  );
}
