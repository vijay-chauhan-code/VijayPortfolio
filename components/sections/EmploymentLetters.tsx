import DocumentPreview from "@/components/common/DocumentPreview";
import letters from "@/lib/letters.generated.json";

export default function EmploymentLetters() {
  return (
    <section aria-labelledby="letters-title" className="mt-8" data-reveal="">
      <h3 id="letters-title" className="mb-1!">
        Employment letters
      </h3>
      <p>Simplifyte Labs Private Limited</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {letters.map((letter) => (
          <DocumentPreview
            key={letter.file}
            file={letter.file}
            letter={letter}
          />
        ))}
      </div>
    </section>
  );
}
