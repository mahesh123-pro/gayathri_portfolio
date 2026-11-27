import { ContactSection, PageIntro, ProjectsSection } from "@/components/sections/overview";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Projects",
  "Explore KrishiUnnati, Manakrishi and Prolance Network: full-stack, mobile, IoT and cloud projects by Adivi Gayathri.",
  "/projects",
);
export default function Projects() {
  return (
    <>
      <PageIntro
        label="A SELECTION OF MY WORK"
        title="Built with purpose."
        description="From connected agriculture to real-time platforms, these projects bring together practical problems and thoughtful engineering."
      />
      <ProjectsSection full />
      <ContactSection />
    </>
  );
}
