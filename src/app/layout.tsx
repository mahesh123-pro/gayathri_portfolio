import { headingFont, bodyFont, monoFont } from "@/lib/fonts";
import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/layout/providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/metadata";
export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "Adivi Gayathri | Tech Lead & Full-Stack Developer",
    template: "%s | Adivi Gayathri",
  },
  description:
    "Explore Adivi Gayathri’s portfolio, featuring full-stack development, cloud engineering, technical leadership and real-world technology projects.",
  keywords: [
    "Adivi Gayathri",
    "Tech Lead Hyderabad",
    "Full-Stack Developer",
    "AWS Certified Cloud Practitioner",
    "Cloud Engineering",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
  ],
  authors: [{ name: profile.name }],
  openGraph: { type: "website", siteName: "Adivi Gayathri", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    email: `mailto:${profile.email}`,
    worksFor: { "@type": "Organization", name: profile.company },
    address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
    ...(siteUrl ? { url: siteUrl } : {}),
    knowsAbout: ["Full-stack development", "Cloud engineering", "AWS", "React", "Next.js"],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: "AWS Certified Cloud Practitioner",
      credentialCategory: "Certification",
    },
  };
  return (
    <html
      lang="en"
      className={headingFont.variable + " " + bodyFont.variable + " " + monoFont.variable}
      suppressHydrationWarning
    >
      <body id="top">
        <Providers>
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <Header />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
