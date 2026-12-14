import portrait from "@/public/images/profile.jpg";
import { resume } from "@/lib/resume";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  BriefcaseBusiness,
  Globe,
  Layers,
  GraduationCap,
} from "lucide-react";
import { stats, person } from "@/data/profile";
import { Count } from "@/components/common/Reveal";
import { Button } from "@/components/ui/Elements";
const icons = [BriefcaseBusiness, Globe, Layers, GraduationCap];
export default function Hero() {
  return (
    <section id="home">
      <div className="wrap">
        <div className="hero">
          <div className="copy">
            <div className="available">
              Available for full-time opportunities
            </div>
            <h1>
              <small>Hi, I’m </small>
              {person.name}
              <span>.</span>
            </h1>
            <div className="role">{person.role}</div>
            <p>{person.intro}</p>
            <div className="actions">
              <Button primary href="#projects">
                View My Work <ArrowUpRight />
              </Button>
              <a
                className="btn"
                href={resume.file ?? "#resume"}
                download={resume.file ? resume.filename : undefined}
              >
                <Download />
                {resume.file ? "Download Resume" : "Resume"}
              </a>
              <Button href="#contact">
                <Mail />
                Contact Me
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <div className="location">
                <MapPin size={16} />
                {person.location}
              </div>
            </div>
          </div>
          <div className="art">
            <picture>
              <source
                media="(prefers-reduced-motion: no-preference) and (pointer: fine) and (min-width: 768px)"
                srcSet="/images/tech-orbit.svg"
              />
              <Image
                width={540}
                height={540}
                loading="eager"
                fetchPriority="high"
                src="/images/vc.svg"
                alt=""
              />
            </picture>
            <Image
              preload
              className="portrait"
              sizes="(max-width: 639px) min(44vw, 167px), (min-width: 700px) and (max-width: 959px) 177px, (min-width: 1160px) 265px, 225px"
              src={portrait}
              alt={person.name}
            />
          </div>
        </div>
        <div className="stats">
          {stats.map(([value, label], i) => {
            const Icon = icons[i];
            return (
              <div key={label}>
                <Icon />
                <div>
                  <Count value={value} />
                  <div>{label}</div>
                </div>
              </div>
            );
          })}
        </div>
        <a href="#about" className="scroll">
          <ArrowDown size={16} /> Scroll down
        </a>
      </div>
    </section>
  );
}
