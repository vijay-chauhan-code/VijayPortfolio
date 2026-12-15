import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { Badge } from "@/components/ui/Elements";
import {
  Activity,
  ArrowUpRight,
  Building2,
  Bus,
  Factory,
  Images,
  Landmark,
  Layers,
  Recycle,
  Ship,
  Star,
  type LucideIcon,
} from "lucide-react";

const coverIcons: Record<string, LucideIcon> = {
  "Company website": Layers,
  "Industrial website": Factory,
  "Recycling website": Recycle,
  "Marine website": Ship,
  "Business website": Building2,
  "Public services": Landmark,
  "Media discovery": Images,
  Healthcare: Activity,
  "Public transport": Bus,
};

const routes = [
  "M-8 68 C52 68 46 15 98 35 S155 80 208 4",
  "M-8 16 C48 97 64 5 112 36 S161 65 208 24",
  "M-8 55 C35 8 68 18 97 51 S161 43 208 12",
];

function ProjectTrail({ id }: { id: number }) {
  const route = routes[(id - 1) % routes.length];
  return (
    <svg className="project-trail" viewBox="0 0 200 90" aria-hidden="true">
      {[-14, -7, 0, 7, 14].map((y) => (
        <path key={y} d={route} transform={`translate(0 ${y})`} />
      ))}
      <path className="trail-light" d={route} pathLength="100" />
      <path className="trail-tip" d={route} pathLength="100" />
    </svg>
  );
}

export function Cover({ p, detail = false }: { p: Project; detail?: boolean }) {
  const Icon = coverIcons[p.kind] ?? Layers;
  return (
    <div className={"cover tint" + p.id}>
      {p.thumbnail ? (
        <Image
          fill
          sizes={
            detail
              ? "(min-width:1024px) 575px, 90vw"
              : "(min-width:1160px) 380px, (min-width:700px) 45vw, 90vw"
          }
          className="object-cover"
          src={p.thumbnail.src}
          alt={p.thumbnail.alt}
        />
      ) : (
        <>
          {detail ? <span aria-hidden className="cover-lines" /> : <ProjectTrail id={p.id} />}
          {!detail && (
            <ArrowUpRight className="cover-arrow" aria-hidden size={22} />
          )}
          <div className="relative">
            <Icon className="cover-icon" aria-hidden strokeWidth={1.6} />
            <small>
              {p.category} / {p.kind}
            </small>
            {detail ? (
              <span className="cover-title" aria-hidden="true">
                {p.title}
              </span>
            ) : (
              <h3>{p.title}</h3>
            )}
          </div>
        </>
      )}
    </div>
  );
}
export function Links({ p }: { p: Project }) {
  return (
    <>
      {p.live && (
        <a
          className="btn small"
          aria-label={"View Live Website for " + p.title}
          href={p.live}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Live Website <ArrowUpRight />
        </a>
      )}
      {p.github && (
        <a
          className="btn small"
          aria-label={"GitHub repository for " + p.title}
          href={p.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub <ArrowUpRight />
        </a>
      )}
    </>
  );
}
export function Tags({ p }: { p: Project }) {
  return (
    <div>
      {p.technologies?.map((t) => (
        <Badge key={t}>{t}</Badge>
      ))}
    </div>
  );
}
export function Status({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
      <span className={p.live ? "live" : "accent"}>● {p.status}</span>
      {p.featured && (
        <span className="flex gap-1 items-center accent">
          <Star size={14} /> Featured
        </span>
      )}
    </div>
  );
}
export default function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="card project">
      <Cover p={p} />
      <div className="project-body">
        <Status p={p} />
        {p.thumbnail && <h3>{p.title}</h3>}
        <p>{p.description}</p>
        {p.technologies?.length ? <Tags p={p} /> : null}
        <div className="flex flex-wrap gap-3 items-center mt-auto pt-3">
          <Link
            prefetch={false}
            className="project-details accent py-3 text-sm font-semibold"
            href={"/projects/" + p.slug}
            aria-label={"View details for " + p.title}
          >
            View Details →
          </Link>
          <Links p={p} />
        </div>
      </div>
    </article>
  );
}
