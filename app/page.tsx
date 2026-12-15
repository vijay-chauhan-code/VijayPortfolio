import { pageMetadata, title, description, profile } from "@/lib/seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact";
import Resume from "@/components/sections/Resume";
import JobHeading from "@/components/sections/JobHeading";
import EmploymentLetters from "@/components/sections/EmploymentLetters";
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
            <div data-reveal="">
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
                <div className="skill-circuit" aria-hidden="true">
                  <Icon />
                  <span />
                  <svg width="110" height="44" viewBox="0 0 110 44" fill="none">
                    <path d="M0 22H22L38 6H76 M0 22H100 M0 22H42L58 38H88" />
                    <circle cx="76" cy="6" r="3" />
                    <circle cx="100" cy="22" r="3" />
                    <circle cx="88" cy="38" r="3" />
                  </svg>
                </div>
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
            <JobHeading />
            <div className="grid lg:grid-cols-3 gap-4">
              {job.work.map(([title, Icon, list], i) => (
                <Card key={title} index={i}>
                  <div className="experience-marker" aria-hidden="true">
                    <Icon size={22} />
                    <span>{String(i + 1).padStart(2, "0")}</span>
                  </div>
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
          <article className="case-study" data-reveal="">
            <span className="accent">Project highlight · {job.company}</span>
            <h3>Testing admin workflows</h3>
            <p>
              I tested the admin panel by entering sample data and checking
              how the interface responded at each step. I worked with designers
              and backend developers to resolve issues in the product interface.
            </p>
          </article>
          <EmploymentLetters />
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
