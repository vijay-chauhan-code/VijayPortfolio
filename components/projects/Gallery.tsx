"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import type { Shot } from "@/data/projects";
export default function Gallery({ shots }: { shots: Shot[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, set] = useState<Shot | null>(null);
  return (
    <>
      <h2>Screenshots</h2>
      <div className="project-grid">
        {shots.map((s) => (
          <button
            className="relative aspect-video"
            key={s.src}
            onClick={() => {
              set(s);
              dialog.current?.showModal();
            }}
            aria-label={"Enlarge " + s.alt}
          >
            <Image
              fill
              sizes="(min-width:1160px) 380px, (min-width:700px) 45vw, 90vw"
              className="object-contain"
              {...s}
              alt={s.alt}
            />
          </button>
        ))}
      </div>
      <dialog className="viewer" ref={dialog} aria-label="Enlarged screenshot">
        <button className="btn" onClick={() => dialog.current?.close()}>
          Close
        </button>
        {current && (
          <div className="relative h-[75dvh]">
            <Image
              fill
              className="object-contain"
              sizes="90vw"
              src={current.src}
              alt={current.alt}
            />
          </div>
        )}
      </dialog>
    </>
  );
}
