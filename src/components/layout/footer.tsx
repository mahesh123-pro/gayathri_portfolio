import { CopyrightYear } from "@/components/ui/copyright-year";
import Link from "next/link";
import { ChevronUp, Github, Linkedin } from "lucide-react";
import { navigation, profile } from "@/data/profile";
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <Link href="/" className="brand">
            <span className="monogram">
              ag<span>.</span>
            </span>
            <span>
              {profile.name}
              <span className="brand-sub">Tech Lead · Full-Stack Developer</span>
            </span>
          </Link>
          <nav aria-label="Footer navigation">
            {navigation
              .filter((item) => item.href !== "/")
              .map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
          </nav>
          <a href="#top" className="icon-button" aria-label="Back to top">
            <ChevronUp size={19} />
          </a>
        </div>
        <div className="footer-bottom">
          <p>
            © <CopyrightYear initialYear={new Date().getFullYear()} /> Adivi Gayathri
          </p>
          <p>Built with curiosity, care and code.</p>
          <div>
            <Link href="/privacy">Privacy</Link>
            {profile.socials.github && (
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
            )}
            {profile.socials.linkedin && (
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
