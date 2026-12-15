"use client";
import { memo, useState } from "react";
import { projects } from "@/data/projects";
import { Section } from "@/components/ui/Elements";
import ProjectCard from "./ProjectCard";
const FilterCard = memo(ProjectCard);
const filters = [
  "All Projects",
  "Professional Projects",
  "Full Stack Projects",
  "Frontend Projects",
  "Personal and Academic Projects",
] as const;
export default function Projects() {
  const [filter, set] = useState<(typeof filters)[number]>(filters[0]);
  const visible = projects.filter(
    (p) =>
      filter === filters[0] ||
      (filter === filters[4]
        ? p.category !== "Professional"
        : filter === p.category + " Projects"),
  );
  return (
    <Section id="projects" title="Projects">
      <div
        className="flex flex-wrap gap-2 mb-7"
        role="group"
        aria-label="Filter projects"
      >
        {filters.map((f) => (
          <button
            key={f}
            className="filter"
            aria-pressed={filter === f}
            onClick={() => set(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <span role="status" className="sr-only">
        {visible.length} projects
      </span>
      <div className="project-grid" data-reveal="">
        {visible.map((p) => (
          <FilterCard key={p.id} p={p} />
        ))}
      </div>
      {!visible.length && <p>No projects in this category.</p>}
    </Section>
  );
}
