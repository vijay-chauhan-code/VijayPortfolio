import { job } from "@/data/profile";
import { GitHubIcon } from "@/components/common/Socials";
import { ArrowUpRight } from "lucide-react";

export default function JobHeading() {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h3 className="mb-1!">{job.role}</h3>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[15px]">
          <a
            className="accent font-medium"
            href={job.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {job.company} ↗
          </a>
          <span className="text-[var(--muted)]">{job.dates} · 5 months</span>
        </div>
      </div>
      <a
        className="btn small"
        href={job.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Work GitHub at ${job.company} (opens in a new tab)`}
      >
        <GitHubIcon />
        Work GitHub
        <ArrowUpRight size={16} aria-hidden />
      </a>
    </div>
  );
}
