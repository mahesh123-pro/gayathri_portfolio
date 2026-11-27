import { Mail, MapPin } from "lucide-react";
import { PageIntro } from "@/components/sections/overview";
import { ContactForm } from "@/components/sections/contact-form";
import { CopyEmail } from "@/components/ui/copy-email";
import { profile, publicPhone } from "@/data/profile";
import { isContactConfigured } from "@/lib/contact-config";
import { pageMetadata } from "@/lib/metadata";
export const dynamic = "force-dynamic";
export const metadata = pageMetadata(
  "Contact",
  "Get in touch with Adivi Gayathri for professional opportunities, projects and technology collaborations.",
  "/contact",
);
export default function Contact() {
  return (
    <>
      <PageIntro
        label="LET’S CONNECT"
        title="Good things start with a conversation."
        description="Have an interesting project, professional opportunity or idea to discuss? I’d love to connect."
      />
      <div className="container contact-page-grid">
        <section className="contact-page-info">
          <h2>Let’s build something meaningful.</h2>
          <p>
            Whether it’s a development challenge, a cloud engineering opportunity or a new
            collaboration, my inbox is a good place to start.
          </p>
          <div className="email-row">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <CopyEmail email={profile.email} />
          </div>
          <p className="location-line">
            <MapPin size={17} />
            {profile.location}
          </p>
          {publicPhone && <a href={`tel:${publicPhone}`}>{publicPhone}</a>}
          {profile.socials.github && (
            <p>
              <a href={profile.socials.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </p>
          )}
          {profile.socials.linkedin && (
            <p>
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </p>
          )}
        </section>
        {isContactConfigured() ? (
          <ContactForm email={profile.email} />
        ) : (
          <section className="email-fallback">
            <Mail size={32} strokeWidth={1.3} />
            <h2>A direct line to my inbox.</h2>
            <p>
              Send me an email with a little about yourself and what you have in mind. I look
              forward to hearing from you.
            </p>
            <a className="button" href={`mailto:${profile.email}?subject=Let%E2%80%99s%20connect`}>
              Write an email
            </a>
            <p className="fine-print">
              You can also copy the address and use your preferred email app.
            </p>
          </section>
        )}
      </div>
    </>
  );
}
