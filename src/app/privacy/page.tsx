import { PageIntro } from "@/components/sections/overview";
import { pageMetadata } from "@/lib/metadata";
import { profile } from "@/data/profile";
export const metadata = pageMetadata(
  "Privacy",
  "How this portfolio handles contact messages, theme preferences and personal information.",
  "/privacy",
);
export default function Privacy() {
  return (
    <>
      <PageIntro
        label="PRIVACY"
        title="A little clarity on your data."
        description="This portfolio uses only the information needed to make the website and contact experience work."
      />
      <article className="container prose-page">
        <h2>Browsing</h2>
        <p>
          No advertising trackers or analytics are installed. Your theme preference is stored in
          your browser’s local storage. The hosting provider may process standard access logs under
          its own policies.
        </p>
        <h2>Getting in touch</h2>
        <p>
          Email links open your own email application. When the website contact form is enabled,
          your name, email, subject and message are sent through the configured email provider to
          Gayathri. Do not include confidential or sensitive information.
        </p>
        <h2>Spam prevention</h2>
        <p>
          When the contact form is enabled, hashed request identifiers and temporary counters may be
          used to limit spam. Message contents are not stored in a portfolio database. Email
          correspondence remains in the recipient’s email account.
        </p>
        <h2>Questions or deletion requests</h2>
        <p>
          Contact <a href={`mailto:${profile.email}`}>{profile.email}</a> for questions about
          information shared through this website.
        </p>
      </article>
    </>
  );
}
