"use client";
import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Copy, Send } from "lucide-react";
import { inquiries } from "@/data/inquiries";
import type { Message } from "@/lib/message";
import { person } from "@/data/profile";
import { emailLink } from "@/lib/contact";
import { Section } from "@/components/ui/Elements";
import Socials from "@/components/common/Socials";
const fields = [
  ["name", "Full Name", 100],
  ["email", "Email Address", 254],
  ["subject", "Subject", 150],
  ["message", "Message", 4000],
] as const;
export default function Contact() {
  const confirmation = useRef<HTMLDialogElement>(null);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [feedback, setFeedback] = useState("");
  const [copy, setCopy] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Message>({
    resolver: async (values, context, options) => {
      const validation = await import("@/lib/message").catch(() => null);
      if (!validation)
        return {
          values: {},
          errors: {
            message: {
              type: "load",
              message:
                "Validation could not load. Refresh or email me directly.",
            },
          },
        };
      const { schema } = validation;
      return zodResolver(schema)(values, context, options);
    },
  });
  useEffect(() => {
    const controller = new AbortController();
    const section = document.getElementById("contact");
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        fetch("/api/contact", {
          signal: AbortSignal.any([
            controller.signal,
            AbortSignal.timeout(8000),
          ]),
        })
          .then((r) => r.json())
          .then((v) => setAvailable(v.available === true))
          .catch(() => {
            if (!controller.signal.aborted) setAvailable(false);
          });
      },
      { rootMargin: "600px" },
    );
    if (section) observer.observe(section);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);
  async function submit(values: Message) {
    setFeedback("");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(20000),
      });
      const result = await r.json();
      if (r.ok && result.accepted === true) {
        reset();
        confirmation.current?.showModal();
      } else
        setFeedback(
          result.error ||
            "Delivery could not be confirmed. Please email me directly.",
        );
    } catch {
      setFeedback("Delivery could not be confirmed. Please email me directly.");
    }
  }
  return (
    <Section id="contact" title="Contact Me">
      <div className="grid lg:grid-cols-[2fr_3fr] gap-8">
        <div className="min-w-0">
          <p>Open to full-time developer opportunities.</p>
          <div className="flex items-center gap-1">
            <a className="break-all accent" href={emailLink}>
              {person.email}
            </a>
            <button
              aria-label="Copy email address"
              className="icon shrink-0"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(person.email);
                  setCopy("Email copied.");
                } catch {
                  setCopy("Select the email address to copy it manually.");
                }
              }}
            >
              <Copy />
            </button>
          </div>
          <div role="status" className="text-sm accent">
            {copy}
          </div>
          <a
            className="inline-block py-3"
            href={"tel:" + person.phone.replaceAll(" ", "")}
          >
            {person.phone}
          </a>
          <p>{person.location}</p>
          <Socials />
        </div>
        <form
          method="post"
          action="/api/contact"
          className="card inquiry"
          noValidate
          onChange={() => setFeedback("")}
          onSubmit={handleSubmit(submit, () => setFeedback(""))}
          aria-busy={isSubmitting}
        >
          <input
            hidden
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
          <label>
            Inquiry type
            <select
              disabled={isSubmitting}
              {...register("category")}
              defaultValue="General Inquiry"
            >
              {inquiries.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
          </label>
          {fields.map(([key, label, maxLength]) => {
            const props = {
              ...register(key),
              maxLength,
              required: true,
              readOnly: isSubmitting,
              "aria-invalid": !!errors[key],
              "aria-describedby": errors[key] ? key + "-error" : undefined,
            };
            return (
              <div key={key}>
                <label>
                  {label}
                  {key === "message" ? (
                    <textarea rows={5} {...props} />
                  ) : (
                    <input
                      type={key === "email" ? "email" : "text"}
                      autoComplete={key === "subject" ? "off" : key}
                      {...props}
                    />
                  )}
                </label>
                {errors[key] && (
                  <span className="invalid" role="alert" id={key + "-error"}>
                    {errors[key]?.message}
                  </span>
                )}
              </div>
            );
          })}
          <div role="status" className="delivery">
            {available === null
              ? "Checking delivery availability…"
              : !available
                ? "The form is currently unavailable. Please email me directly."
                : feedback}
          </div>
          <div className="flex items-center flex-wrap gap-5">
            <button
              disabled={!available || isSubmitting}
              className="btn primary"
              type="submit"
            >
              <Send />
              {isSubmitting ? "Sending…" : "Send Message"}
            </button>
            <a className="accent" href={emailLink}>
              Email directly ↗
            </a>
          </div>
        </form>
      </div>
      <dialog ref={confirmation} className="contact-success" aria-labelledby="sent-title" aria-describedby="sent-note">
        <Check aria-hidden="true" size={56} />
        <h3 id="sent-title">Message sent!</h3>
        <p id="sent-note">Thanks for reaching out. I’ll reply to the email address you provided.</p>
        <button type="button" className="btn primary" onClick={() => confirmation.current?.close()}>
          Done
        </button>
      </dialog>
    </Section>
  );
}
