import { resume } from "@/lib/resume";
import { requestResume } from "@/lib/contact";
import { person, job, degrees } from "@/data/profile";
import { Section, Button } from "@/components/ui/Elements";
import ResumeActions from "./ResumeActions";
import { BriefcaseBusiness, GraduationCap } from "lucide-react";
export default function Resume() {
  return (
    <Section id="resume" title="Resume">
      <div className="card grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="!text-2xl !mb-1">{person.name}</h3>
          <p>
            {person.role} · {person.location}
          </p>
          <p>
            I build responsive websites and product interfaces with React.js,
            Next.js and Tailwind CSS. For my academic projects, I’ve used Java,
            Spring Boot and MySQL to build backend services.
          </p>
          {resume.file ? (
            <ResumeActions file={resume.file} />
          ) : (
            <>
              <p>The PDF is currently unavailable. Request a copy by email.</p>
              <Button primary href={requestResume}>
                Request Resume ↗
              </Button>
            </>
          )}
        </div>
        <div className="border-[var(--line)] border-t pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8">
          <h3 className="flex items-center gap-2">
            <BriefcaseBusiness className="accent" size={20} aria-hidden="true" />
            Experience
          </h3>
          <strong>{job.company}</strong> · {job.role}
          <p>{job.dates}</p>
          <p>
            Contributed to five business websites, integrated REST APIs and
            fixed layout issues across mobile and desktop.
          </p>
          <h3 className="flex items-center gap-2">
            <GraduationCap className="accent" size={21} aria-hidden="true" />
            Education
          </h3>
          {degrees.map((d) => (
            <div key={d.title} className="text-[15px] leading-7">
              {d.title} · <span className="text-[var(--muted)]">{d.status}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
