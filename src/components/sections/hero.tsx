import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Cloud, Code2, Download, MapPin, ShieldCheck } from "lucide-react";
import { profile } from "@/data/profile";
import styles from "@/styles/hero.module.scss";
export function Hero() {
  return (
    <section className={`container ${styles.hero}`} id="home" aria-labelledby="hero-title">
      <div className={styles.copy}>
        <p className="eyebrow hero-intro">
          <span className="intro-line" /> HELLO, I’M
        </p>
        <h1 id="hero-title" className={styles.name}>
          Adivi
          <br />
          Gayathri<span>.</span>
        </h1>
        <h2 className={styles.headline}>
          Building meaningful digital experiences, from idea to production.
        </h2>
        <p className={styles.description}>{profile.introduction}</p>
        <div className={styles.badges}>
          <span>
            <Code2 size={14} /> Tech Lead
          </span>
          <span>
            <ShieldCheck size={14} /> AWS Certified
          </span>
          <span>Full-Stack Developer</span>
        </div>
        <div className={styles.actions}>
          <Link href="/projects" className="button">
            Explore my work
          </Link>
          <a
            href={profile.resume.url}
            download={profile.resume.filename}
            className="button button-outline"
          >
            <Download size={16} /> Download resume
          </a>
        </div>
        <Link href="/contact" className="text-link hero-contact">
          Get in touch <span className="link-line" aria-hidden="true" />
        </Link>
      </div>
      <div className={styles.visual}>
        <div className={styles.photoFrame}>
          <Image
            src={profile.photo.src}
            alt={profile.photo.alt}
            width={1086}
            height={1448}
            priority
            fetchPriority="high"
            sizes="(max-width: 700px) 85vw, (max-width: 1100px) 42vw, 430px"
            className={styles.photo}
          />
          <div className={styles.photoOverlay} />
          <span className={styles.photoLabel}>
            A LITTLE CURIOSITY.
            <br />A LOT OF POSSIBILITY.
          </span>
          <span className={styles.photoMonogram}>ag.</span>
        </div>
        <div className={styles.certCard}>
          <span className={styles.certIcon}>
            <ShieldCheck size={26} strokeWidth={1.5} />
          </span>
          <span>
            <span className={styles.certEyebrow}>AMAZON WEB SERVICES</span>
            <strong>
              Certified Cloud
              <br />
              Practitioner
            </strong>
          </span>
        </div>
        <div className={styles.codeCard}>
          <Cloud size={18} />
          <span>build. deploy. make an impact.</span>
        </div>
        <span className={styles.decorativePlus} aria-hidden="true">
          +
        </span>
        <div className={styles.location}>
          <MapPin size={14} /> Based in Hyderabad, India
        </div>
      </div>
      <div className={styles.heroBottom}>
        <a href="#about" className="scroll-link">
          <span className="scroll-icon">
            <ChevronDown size={14} />
          </span>{" "}
          A little more about me
        </a>
        <span className="hero-note">SOFTWARE, CLOUD & EVERYTHING IN BETWEEN</span>
      </div>
    </section>
  );
}
