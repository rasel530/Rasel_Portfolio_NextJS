import { AboutSection } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact";
import { ExperienceSection } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { HighlightsSection } from "@/components/sections/highlights";
import { ProjectsSection } from "@/components/sections/projects";
import { SkillsSection } from "@/components/sections/skills";
import { TestimonialsSection } from "@/components/sections/testimonials";

/**
 * The eight sections of the single-page portfolio, in their required order.
 *
 * Every section is a Server Component; only the theme toggle, the navigation
 * and the contact form ship JavaScript to the browser.
 */
export default function Page() {
  return (
    <>
      <Hero />
      <HighlightsSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
