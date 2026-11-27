import {
  ContactSection,
  ExperienceSection,
  CloudSection,
  PageIntro,
} from "@/components/sections/overview";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Experience",
  "Explore Adivi Gayathri’s work as Tech Lead at GKLT Global Solutions, spanning full-stack development, deployment and production maintenance.",
  "/experience",
);
export default function Experience() {
  return (
    <>
      <PageIntro
        label="PROFESSIONAL EXPERIENCE"
        title="From requirements to the real world."
        description="Hands-on responsibility across the application lifecycle, with development, deployment and technical problem-solving at the center."
      />
      <ExperienceSection detailed />
      <CloudSection />
      <ContactSection />
    </>
  );
}
