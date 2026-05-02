"use client";
import AnimatedWords2 from "../animations/AnimatedWords2";
import { monaSans } from "../fonts/monaSans";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAws,
  faCss3Alt,
  faGithub,
  faHtml5,
  faJs,
  faLaravel,
  faNodeJs,
  faPhp,
  faReact,
  faShopify,
  faWordpress,
} from "@fortawesome/free-brands-svg-icons";

const techStack = [
  { label: "React", icon: faReact },
  { label: "Node.js", icon: faNodeJs },
  { label: "Next.js", mark: "NEXT" },
  { label: "NestJS", mark: "NEST" },
  { label: "Express.js", mark: "EX" },
  { label: "HTML", icon: faHtml5 },
  { label: "CSS", icon: faCss3Alt },
  { label: "JavaScript", icon: faJs },
  { label: "TypeScript", mark: "TS" },
  { label: "MongoDB", mark: "MDB" },
  { label: "PostgreSQL", mark: "PG" },
  { label: "PHP", icon: faPhp },
  { label: "React Native", icon: faReact },
  { label: "Laravel", icon: faLaravel },
  { label: "GitHub", icon: faGithub },
  { label: "WordPress", icon: faWordpress },
  { label: "Shopify", icon: faShopify },
  { label: "Wix", mark: "WIX" },
  { label: "Webflow", mark: "WF" },
  { label: "PrestaShop", mark: "PS" },
  { label: "Flutter", mark: "FL" },
  { label: "AWS", icon: faAws },
  { label: "DigitalOcean", mark: "DO" },
  { label: "Vercel", mark: "▲" },
  { label: "cPanel", mark: "CP" },
];

const TechMarquee = () => {
  const repeatedStack = [...techStack, ...techStack];

  return (
    <section className="portfolio-section z-10 w-full py-16 md:py-20">
      <div className="mx-auto mb-10 flex w-[90%] max-w-[1200px] flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="portfolio-kicker mb-4 text-[13px] font-bold uppercase tracking-[0.28em]">
            Stack
          </p>
          <AnimatedWords2
            title={"Tools I build with"}
            style={`flex max-w-[1120px] flex-row flex-wrap items-start pr-5 text-left ${monaSans.className} text-[clamp(58px,10vw,116px)] font-extrabold uppercase leading-[0.9em] text-[var(--pf-text)]`}
          />
        </div>
        <p className="portfolio-muted max-w-[430px] text-[14px] font-semibold uppercase leading-relaxed md:text-right md:text-[15px]">
          Modern web development, CMS builds, ecommerce, API work, and polished
          frontend interfaces.
        </p>
      </div>

      <div className="tech-marquee">
        <div className="tech-marquee-track">
          {repeatedStack.map((tech, index) => (
            <div className="tech-marquee-item" key={`${tech.label}-${index}`}>
              {tech.icon ? (
                <FontAwesomeIcon icon={tech.icon} />
              ) : (
                <span className="text-[13px]">{tech.mark}</span>
              )}
              <span>{tech.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="tech-marquee border-t-0">
        <div className="tech-marquee-track reverse">
          {repeatedStack.reverse().map((tech, index) => (
            <div className="tech-marquee-item" key={`${tech.label}-r-${index}`}>
              {tech.icon ? (
                <FontAwesomeIcon icon={tech.icon} />
              ) : (
                <span className="text-[13px]">{tech.mark}</span>
              )}
              <span>{tech.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechMarquee;
