"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Download, Eye, ExternalLink, X, ZoomIn, ZoomOut } from "lucide-react";
import { resume } from "@/lib/resume";
const paragraphs = resume.pages.flatMap((page) => page.paragraphs);

export default function ResumeActions({ file }: { file: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reading, setReading] = useState(false);
  useEffect(() => {
    const view = window.visualViewport;
    const modal = dialog.current;
    if (!open || !view || !modal) return;
    const fit = () => {
      modal.style.setProperty("--vw", view.width + "px");
      modal.style.setProperty("--vh", view.height + "px");
      modal.style.left = view.offsetLeft + view.width / 2 + "px";
      modal.style.top = view.offsetTop + view.height / 2 + "px";
    };
    fit();
    view.addEventListener("resize", fit);
    view.addEventListener("scroll", fit, { passive: true });
    return () => {
      view.removeEventListener("resize", fit);
      view.removeEventListener("scroll", fit);
    };
  }, [open]);
  const actions = (
    <>
      <a className="btn" href={file} target="_blank" rel="noopener noreferrer">
        <ExternalLink />
        Open PDF
      </a>
      <a className="btn primary" href={file} download={resume.filename}>
        <Download />
        Download
      </a>
    </>
  );
  return (
    <div className="resume-actions mt-6">
      <button
        className="btn primary"
        aria-haspopup="dialog"
        onClick={() => {
          setReading(
            paragraphs.length > 0 &&
              (window.visualViewport?.width ?? innerWidth) < 700,
          );
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        <Eye />
        View Resume
      </button>
      <dialog
        className="cv-preview"
        aria-label="Resume preview"
        ref={dialog}
        onClose={() => {
          setOpen(false);
          setZoom(false);
          setFailed(false);
        }}
      >
        {open && (
          <>
            <div className="cv-toolbar">
              <strong className="mr-auto">Resume</strong>
              {paragraphs.length > 0 && (
                <button
                  className="cv-mode"
                  onClick={() => {
                    setReading(!reading);
                    setZoom(false);
                  }}
                >
                  {reading ? "PDF View" : "Read Text"}
                </button>
              )}
              <button
                className="icon"
                aria-label={zoom ? "Zoom out" : "Zoom in"}
                onClick={() => setZoom(!zoom)}
              >
                {zoom ? <ZoomOut /> : <ZoomIn />}
              </button>
              <button
                className="icon"
                aria-label="Close preview"
                onClick={() => dialog.current?.close()}
              >
                <X />
              </button>
            </div>
            <div
              key={reading ? "text" : "pdf"}
              className="cv-pages"
              tabIndex={0}
              role="region"
              aria-label="Resume pages"
            >
              {reading ? (
                <div
                  className="cv-reader"
                  style={{ fontSize: zoom ? "1.25rem" : "1rem" }}
                >
                  {paragraphs.map((text, index) =>
                    text === text.toUpperCase() ? (
                      <h3 key={index}>{text}</h3>
                    ) : (
                      <p key={index}>{text}</p>
                    ),
                  )}
                </div>
              ) : failed ? (
                <p className="p-4" role="alert">
                  Preview could not load. Open the PDF or download a copy below.
                </p>
              ) : (
                resume.pages.map(({ src, width, height }, i) => (
                  <Image
                    unoptimized
                    loading="eager"
                    key={src}
                    src={src}
                    width={width}
                    height={height}
                    alt={"Vijay Chauhan resume, page " + (i + 1)}
                    onError={() => setFailed(true)}
                    style={{
                      width: zoom ? "180%" : "100%",
                      maxWidth: "none",
                      height: "auto",
                    }}
                  />
                ))
              )}
            </div>
            <div className="cv-tools">{actions}</div>
          </>
        )}
      </dialog>
    </div>
  );
}
