import Image from "next/image";
import { ArrowUp, Download, Mail, MapPin, Phone } from "lucide-react";
import portrait from "@/public/images/profile.jpg";
import { nav, person } from "@/data/profile";
import Socials from "@/components/common/Socials";
import FooterLight from "./FooterLight";
import { resume } from "@/lib/resume";
import { emailLink } from "@/lib/contact";

export default function Footer({ detail = false }: { detail?: boolean }) {
  const root = detail ? "/" : "";
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-intro">
            <a className="footer-identity" href={root + "#home"}>
              <Image src={portrait} width={58} height={58} alt="" />
              <span>
                <b>{person.name}</b>
                {person.role}
              </span>
            </a>
            <p className="footer-status">Open to full-time opportunities</p>
            <Socials />
          </div>
          <nav aria-label="Footer">
            <h2>Explore</h2>
            <div className="quick">
              {nav.map((label) => (
                <a key={label} href={root + "#" + label.toLowerCase()}>
                  {label}
                </a>
              ))}
              <a
                href={resume.file ?? root + "#resume"}
                download={resume.file ? resume.filename : undefined}
              >
                {resume.file ? (
                  <>
                    <Download size={15} aria-hidden />
                    Download CV
                  </>
                ) : (
                  "Resume"
                )}
              </a>
            </div>
          </nav>
          <div className="footer-contact">
            <h2>Get in touch</h2>
            <address>
              <a href={emailLink}>
                <Mail />
                {person.email}
              </a>
              <a href={"tel:" + person.phone.replaceAll(" ", "")}>
                <Phone />
                {person.phone}
              </a>
              <span>
                <MapPin />
                {person.location}
              </span>
            </address>
          </div>
        </div>
        <FooterLight name={person.name} />
        <div className="footer-base">
          <span>
            © {new Date().getFullYear()} {person.name}
          </span>
          <a className="to-top" href={detail ? "#top" : "#home"}>
            Back to top <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
