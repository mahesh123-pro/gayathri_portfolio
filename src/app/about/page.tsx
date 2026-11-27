import Image from "next/image";
import {
  AboutSection,
  ContactSection,
  EducationSection,
  MilestonesSection,
  PageIntro,
  ToolkitSection,
} from "@/components/sections/overview";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "About",
  "Meet Adivi Gayathri, a Hyderabad-based Tech Lead, full-stack developer and Electronics and Communication Engineering student.",
  "/about",
);
export default function About() {
  return (
    <>
      <PageIntro
        label="THE PERSON BEHIND THE CODE"
        title="An engineer’s mind. A builder’s curiosity."
        description="I work where ideas become applications, and applications become something people can use."
      />
      <div className="container about-portrait">
        <Image
          src={profile.photo.src}
          alt="Adivi Gayathri, Tech Lead and full-stack developer"
          width={1086}
          height={1448}
          sizes="(max-width: 700px) 90vw, 400px"
          priority
        />
        <div>
          <p className="eyebrow">BASED IN HYDERABAD, INDIA</p>
          <h2>Hi, I’m Gayathri.</h2>
          <p>{profile.introduction}</p>
          <p>
            Alongside my role at GKLT Global Solutions, I’m pursuing a B.Tech in Electronics and
            Communication Engineering at MLRITM, with an expected graduation in May 2027.
          </p>
        </div>
      </div>
      <AboutSection detailed />
      <EducationSection />
      <ToolkitSection />
      <MilestonesSection />
      {profile.philosophy.approved && (
        <section className="section container">
          <blockquote>{profile.philosophy.quote}</blockquote>
          <ul>
            {profile.philosophy.principles.map((principle) => (
              <li key={principle}>{principle}</li>
            ))}
          </ul>
        </section>
      )}
      <ContactSection />
    </>
  );
}
