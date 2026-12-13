import type { Metadata } from "next";
import { person } from "@/data/profile";
const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
function origin(value: string) {
  const url = new URL(value);
  if (
    !["https:", "http:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  )
    throw new Error("NEXT_PUBLIC_SITE_URL must be a public HTTP(S) origin");
  return url.origin;
}
export const site = configured ? origin(configured) : undefined;
export const title = person.name + " | " + person.role + " Portfolio";
export const description =
  "Explore Vijay Chauhan's professional portfolio featuring React.js, Next.js, full-stack development projects, real-world internship experience, responsive web development, and professional business websites.";
export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = site ? site + path : undefined;
  const images = site
    ? [
        {
          url: site + "/share.png",
          width: 1200,
          height: 630,
          alt: person.name + " — " + person.role,
        },
      ]
    : undefined;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: "website",
      siteName: person.name,
      title,
      description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
export const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: title,
  url: site,
  description,
  mainEntity: {
    "@type": "Person",
    name: person.name,
    jobTitle: person.role,
    url: site,
    sameAs: [person.github, person.linkedin],
    knowsAbout: [
      "React.js",
      "Next.js",
      "JavaScript",
      "Tailwind CSS",
      "Responsive web design",
    ],
  },
};
