import { pageMetadata, title, description, profile } from "@/lib/seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact";
import Resume from "@/components/sections/Resume";
import { resume } from "@/lib/resume";
import {
  Section,
  Card,
  Badge,
  Button,
  Timeline,
} from "@/components/ui/Elements";
import Projects from "@/components/projects/Projects";
import Hero from "@/components/sections/Hero";
import PageEffects from "@/components/common/PageEffects";
import { person, skills, highlights, degrees, job } from "@/data/profile";

import { CodeXml, Lightbulb, Users, BookOpen } from "lucide-react";

export const metadata = pageMetadata("/", title, description);
const icons = [CodeXml, Lightbulb, Users, BookOpen];
export default function Page() {
  return (
    <>
      <a className="skip" href="#home">
        Skip to content
      </a>
      <Header pdf={resume.file} />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
          }}
        />
        <Hero />
        <PageEffects />
        <Section id="about" title="About Me">
          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              {person.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <Button primary href="#contact">
                Get in touch ↗
              </Button>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map(([title, text], i) => {
                const Icon = icons[i];
                return (
                  <Card key={title} index={i}>
                    <Icon />
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>
        <Section id="skills" title="Technical Skills">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 skills">
            {skills.map(([title, Icon, list], i) => (
              <Card key={title} index={i}>
                <Icon />
                <h3>{title}</h3>
                {list.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </Card>
            ))}
          </div>
        </Section>
        <Section id="experience" title="Professional Experience">
          <Timeline>
            <span className="accent">{job.dates}</span>
            <h3>{job.role}</h3>
            <p>
              <a
                className="accent"
                href={job.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {job.company} ↗
              </a>{" "}
              · {job.type}
            </p>
            <div className="grid lg:grid-cols-3 gap-4">
              {job.work.map(([title, Icon, list], i) => (
                <Card key={title} index={i}>
                  <Icon />
                  <h3>{title}</h3>
                  <ul>
                    {list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </Timeline>
          <article className="case-study">
            <span className="accent">Product development</span>
            <h3>Responsive Product UI Development at Simplifyte</h3>
            <p>
              I worked with designers and backend developers on the existing
              software product at Simplifyte. I adapted pages for phones,
              tablets and desktops, improved visual consistency with reusable
              React components and connected interfaces to REST APIs.
            </p>
            <p>
              I entered test data in the admin panel, checked workflows and
              fixed interface bugs.
            </p>
          </article>
        </Section>
        <Projects />
        <Section id="education" title="Education">
          {degrees.map((d) => (
            <Timeline key={d.title}>
              <Badge>{d.status}</Badge>
              <h3>{d.title}</h3>
              <p>{d.school}</p>
            </Timeline>
          ))}
        </Section>
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
