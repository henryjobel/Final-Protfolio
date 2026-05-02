"use client";
import ProjectGrid from "./ProjectGrid";
import AnimatedBody from "../animations/AnimatedBody";
import AnimatedWords2 from "../animations/AnimatedWords2";
import { monaSans } from "../fonts/monaSans";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";

type WorkProps = {
  theme: "night" | "day";
  onToggleTheme: () => void;
};

const Work = ({ theme, onToggleTheme }: WorkProps) => {
  const isDay = theme === "day";

  return (
    <section
      className="portfolio-section project-stack-section relative z-10 flex w-full flex-col items-center justify-center py-20 md:py-24 lg:py-28"
      id="work"
    >
      <div className="mb-12 flex w-[90%] max-w-[1200px] flex-col gap-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[780px]">
          <p className="portfolio-kicker mb-4 text-[13px] font-bold uppercase tracking-[0.28em]">
            Selected Work
          </p>
          <AnimatedWords2
            title={"Websites that feel sharp and ship fast"}
            style={`flex max-w-[1120px] flex-row flex-wrap items-start pr-5 text-left ${monaSans.className} text-[clamp(58px,10vw,116px)] font-extrabold uppercase leading-[0.9em] text-[var(--pf-text)]`}
          />
          <AnimatedBody
            text="High-converting websites, clean frontend builds, WordPress systems, and product interfaces for growing brands."
            className="portfolio-muted mt-6 max-w-[620px] font-sans text-[15px] font-medium leading-relaxed md:text-[16px]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {["Frontend", "WordPress", "Shopify"].map((label) => (
            <span
              key={label}
              className="portfolio-chip rounded px-4 py-2 font-sans text-[12px] font-medium tracking-normal"
            >
              {label}
            </span>
          ))}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${isDay ? "night" : "day"} mode`}
            className="portfolio-surface flex h-11 items-center gap-3 rounded px-3 font-sans text-[12px] font-medium tracking-normal transition duration-300 hover:-translate-y-0.5"
            data-blobity
            data-blobity-radius="28"
            data-blobity-magnetic="false"
          >
            <span className="grid h-7 w-7 place-items-center rounded bg-[var(--pf-text)] text-[var(--pf-bg)]">
              <FontAwesomeIcon icon={isDay ? faSun : faMoon} />
            </span>
            {isDay ? "Day" : "Night"}
          </button>
        </div>
      </div>

      <ProjectGrid />
    </section>
  );
};

export default Work;
