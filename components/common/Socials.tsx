import { person } from "@/data/profile";
import { Mail } from "lucide-react";
import { emailLink } from "@/lib/contact";
export function GitHubIcon() {
  return (
    <svg
      aria-hidden
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2c-3.06.66-3.71-1.3-3.71-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.47-2.44-.28-5-1.22-5-5.44 0-1.2.43-2.19 1.13-2.96-.11-.28-.49-1.4.11-2.92 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.52 0c2.1-1.43 3.03-1.13 3.03-1.13.6 1.52.22 2.64.1 2.92a4.3 4.3 0 0 1 1.14 2.96c0 4.23-2.58 5.16-5.03 5.43.4.34.75 1 .75 2.04v2.97c0 .3.2.64.76.53A11 11 0 0 0 12 1" />
    </svg>
  );
}

export default function Socials({
  quick = false,
  pdf,
  detail = false,
}: {
  quick?: boolean;
  pdf?: string | null;
  detail?: boolean;
}) {
  return (
    <div className={quick ? "quick-links social" : "social flex items-center"}>
      <a
        target="_blank"
        rel="noopener noreferrer"
        href={person.github}
        aria-label="GitHub"
        title="GitHub"
      >
        <GitHubIcon />
      </a>
      <a
        target="_blank"
        rel="noopener noreferrer"
        href={person.linkedin}
        aria-label="LinkedIn"
        title="LinkedIn"
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M4 2h16q2 0 2 2v16q0 2-2 2H4q-2 0-2-2V4q0-2 2-2M5 9h3v10H5zm1.5-4a1.65 1.65 0 1 0 .01 3.3A1.65 1.65 0 0 0 6.5 5M10 9h3v1.4C15 7.5 19 8.6 19 13v6h-3v-5.5c0-2.6-3-2.6-3 0V19h-3z"
          />
        </svg>
      </a>
      {quick ? (
        <a
          aria-label="Contact"
          title="Contact"
          href={detail ? "/#contact" : "#contact"}
        >
          <Mail />
        </a>
      ) : (
        <a aria-label="Email" href={emailLink}>
          <Mail />
        </a>
      )}
      {quick && pdf && (
        <a
          href={pdf}
          className="cv"
          aria-label="CV - View Resume"
          title="View Resume"
          target="_blank"
          rel="noopener noreferrer"
        >
          CV
        </a>
      )}
    </div>
  );
}
