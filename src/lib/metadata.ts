import type { Metadata } from "next";
export const siteUrl = (() => {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_SITE_URL || "");
    return url.protocol === "https:" ? url.origin : undefined;
  } catch {
    return undefined;
  }
})();
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    ...(siteUrl ? { alternates: { canonical: `${siteUrl}${path}` } } : {}),
    openGraph: {
      title: `${title} | Adivi Gayathri`,
      description,
      type: "website",
      ...(siteUrl ? { url: `${siteUrl}${path}` } : {}),
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Adivi Gayathri — Tech Lead & Full-Stack Developer",
        },
      ],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}
