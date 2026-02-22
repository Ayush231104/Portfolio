import { Container } from "@/components/layout";
import { HeroContent } from "@/components/hero";
import {
  AboutSection,
  ProjectsSection,
  TechStackSection,
  ContactSection,
} from "@/components/sections";
import { siteConfig } from "@/lib/data/site";

export default function Home() {
  return (
    <>
      <section
        className="relative flex min-h-screen items-center justify-center overflow-hidden"
        aria-labelledby="hero-heading"
      >
        {/* Background radial glows */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/20 blur-[120px]" />
          <div className="absolute left-1/3 top-2/3 h-[300px] w-[300px] rounded-full bg-blue-500/10 blur-[100px]" />
          <div className="absolute right-1/4 top-1/4 h-[250px] w-[250px] rounded-full bg-violet-600/10 blur-[80px]" />
        </div>
        <Container className="relative">
          <HeroContent
            title={siteConfig.title}
            shortBio={siteConfig.shortBio}
            name={siteConfig.name}
          />
        </Container>
      </section>

      <AboutSection />
      <hr className="border-0 h-px bg-gradient-to-r from-transparent via-zinc-700/40 to-transparent" />
      <ProjectsSection />
      <hr className="border-0 h-px bg-gradient-to-r from-transparent via-zinc-700/40 to-transparent" />
      <TechStackSection />
      <hr className="border-0 h-px bg-gradient-to-r from-transparent via-zinc-700/40 to-transparent" />
      <ContactSection />
    </>
  );
}
