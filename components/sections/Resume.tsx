import { FileText } from "lucide-react";
import { person } from "@/data/profile";
import { resume } from "@/lib/resume";
import { requestResume } from "@/lib/contact";
import { Section, Button } from "@/components/ui/Elements";
import DocumentPreview from "@/components/common/DocumentPreview";

export default function Resume() {
  const pages = resume.pages.length;
  return (
    <Section id="resume" title="Resume">
      <div className="card flex flex-col items-start gap-5 md:flex-row md:items-center">
        <div className="rounded-2xl bg-[var(--glow)] p-4">
          <FileText className="accent" size={30} aria-hidden="true" />
        </div>
        <div className="md:mr-auto">
          <h3 className="mb-1!">{person.name}</h3>
          <p>{person.role} · {person.location}</p>
          {resume.file && (
            <div className="accent mt-2 text-sm font-medium">
              PDF · {pages} {pages === 1 ? "page" : "pages"}
            </div>
          )}
        </div>
        {resume.file ? (
          <DocumentPreview file={resume.file} />
        ) : (
          <Button primary href={requestResume}>
            Request Resume ↗
          </Button>
        )}
      </div>
    </Section>
  );
}
