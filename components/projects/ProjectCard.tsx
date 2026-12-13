import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { Badge } from "@/components/ui/Elements";
import { ArrowUpRight, Star } from "lucide-react";
export function Cover({ p, detail = false }: { p: Project; detail?: boolean }) {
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
          <span aria-hidden className="orbit" />
          <div className="relative">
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
