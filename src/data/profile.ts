export const profile = {
  name: "Adivi Gayathri",
  firstName: "Gayathri",
  initials: "AG",
  role: "Tech Lead",
  company: "GKLT Global Solutions Pvt. Ltd.",
  location: "Hyderabad, India",
  email: "gayathriadivi30@gmail.com",
  headline: "Building meaningful digital experiences, from idea to production.",
  introduction:
    "I’m a Tech Lead and full-stack developer with a passion for building practical applications, solving real-world problems and deploying reliable solutions using modern web and cloud technologies.",
  about: [
    "I’m an Electronics and Communication Engineering student and Tech Lead based in Hyderabad, India. My work brings together full-stack development, cloud technologies and practical problem-solving.",
    "At GKLT Global Solutions, I work across the application development lifecycle — from understanding requirements and building applications to managing deployments and resolving production challenges.",
    "I enjoy exploring how technology can solve real-world problems, particularly through scalable applications, connected systems and cloud-powered platforms.",
  ],
  education: {
    degree: "Bachelor of Technology",
    subject: "Electronics and Communication Engineering",
    institution: "Marri Laxman Reddy Institute of Technology and Management",
    shortName: "MLRITM",
    duration: "September 2023 – May 2027",
    cgpa: "8.2",
    expectedGraduation: "May 2027",
  },
  resume: {
    url: "/resume/gayathri-resume.pdf",
    filename: "Adivi-Gayathri-Resume.pdf",
    approvedOriginal: false,
  },
  photo: { src: "/images/profile/gayathri.webp", alt: "Adivi Gayathri" },
  phone: { enabled: false, approvedForPublicDisplay: false, number: "" },
  socials: { github: undefined as string | undefined, linkedin: undefined as string | undefined },
  philosophy: {
    approved: false,
    quote:
      "Good engineering is not just about writing code. It is about understanding problems, building reliable solutions and making technology useful for people.",
    principles: [
      "Understand the problem.",
      "Keep solutions simple.",
      "Build with reliability in mind.",
      "Learn through practical execution.",
    ],
  },
};
export const publicPhone =
  profile.phone.enabled && profile.phone.approvedForPublicDisplay
    ? profile.phone.number
    : undefined;
export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];
