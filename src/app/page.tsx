import { SectionIndicators } from "@/components/layout/section-indicators";
import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import {
  AboutSection,
  CloudSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  Highlights,
  MilestonesSection,
  ProjectsSection,
  TaglineSection,
  ToolkitSection,
} from "@/components/sections/overview";
import { pageMetadata } from "@/lib/metadata";
export const metadata: Metadata = {
  ...pageMetadata(
    "Adivi Gayathri",
    "Explore Adivi Gayathri’s portfolio, featuring full-stack development, cloud engineering, technical leadership and real-world technology projects.",
    "/",
  ),
  title: { absolute: "Adivi Gayathri | Tech Lead & Full-Stack Developer" },
};
export default function Home() {
  return (
    <>
      <SectionIndicators />
      <Hero />
      <Highlights />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <CloudSection />
      <ToolkitSection />
      <MilestonesSection />
      <EducationSection />
      <TaglineSection />
      <ContactSection />
    </>
  );
}
