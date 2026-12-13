import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/projects";
import { person } from "@/data/profile";
import ProjectCard, {
  Tags,
  Links,
  Status,
  Cover,
} from "@/components/projects/ProjectCard";
import Gallery from "@/components/projects/Gallery";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { resume } from "@/lib/resume";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
async function lookup({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await lookup(props);
  return pageMetadata(
    "/projects/" + p.slug,
    p.title + " | " + person.name,
    p.description,
  );
}
export default async function Detail(props: Props) {
  const p = await lookup(props);
  const related = projects
    .filter((q) => q.id !== p.id)
    .sort(
      (a, b) =>
        Number(b.category === p.category) - Number(a.category === p.category),
    )
    .slice(0, 3);
  return (
    <>
      <a className="skip" href="#top">
        Skip to content
      </a>
      <Header detail pdf={resume.file} />
      <main id="top" className="wrap detail">
        <Link href="/#projects" className="accent back-link">
          ← Back to Projects
        </Link>
        <div className="grid lg:grid-cols-2 gap-8 items-center my-12">
          <div>
            <Status p={p} />
            <h1>{p.title}</h1>
            <p>{p.description}</p>
            <div className="flex gap-3 flex-wrap">
              <Links p={p} />
            </div>
          </div>
          <Cover p={p} detail />
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card">
            <h2>Overview</h2>
            <p>{p.overview}</p>
            <h3>My contribution</h3>
            <p>{p.contribution}</p>
          </div>
          <div className="card">
            <h2>Project details</h2>
            <p>
              {p.category} · {p.kind}
            </p>
            {p.features && (
              <>
                <h3>Main features</h3>
                <ul>
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </>
            )}
            {p.technologies && (
              <>
                <h3>Technologies</h3>
                <Tags p={p} />
              </>
            )}
          </div>
        </div>
        {p.gallery?.length ? <Gallery shots={p.gallery} /> : null}
        <h2>Related projects</h2>
        <div className="project-grid">
          {related.map((q) => (
            <ProjectCard key={q.id} p={q} />
          ))}
        </div>
      </main>
      <Footer detail />
    </>
  );
}
