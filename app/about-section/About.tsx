import "../animations/animate.css";
import AnimatedWords2 from "../animations/AnimatedWords2";
import { monaSans } from "../fonts/monaSans";

const metrics = [
  ["UI", "Conversion-ready interfaces"],
  ["API", "Connected data flows"],
  ["CMS", "Editable content systems"],
  ["OPS", "Launch and deployment"],
];

const modules = [
  {
    title: "Interface Systems",
    copy: "Clean layouts, responsive components, motion details, and design systems that make products feel premium.",
    tags: ["React", "Next.js", "Tailwind", "Framer"],
  },
  {
    title: "Backend Logic",
    copy: "APIs, authentication, dashboards, databases, and reliable flows behind the user experience.",
    tags: ["Node.js", "NestJS", "MongoDB", "PostgreSQL"],
  },
  {
    title: "Business Platforms",
    copy: "CMS, ecommerce, and no-code friendly builds that clients can actually manage after launch.",
    tags: ["WordPress", "Shopify", "Webflow", "Laravel"],
  },
];

const pipeline = ["Discovery", "UX Map", "Build", "Deploy", "Optimize"];

const About = () => {
  return (
    <section
      className="portfolio-section relative z-10 w-full pt-20 pb-24 md:pt-24 md:pb-32 lg:pt-28 lg:pb-36"
      id="about"
    >
      <div className="mx-auto flex w-[90%] max-w-[1200px] flex-col">
        <p className="portfolio-kicker mb-5 text-left text-[13px] font-bold uppercase tracking-[0.28em]">
          About
        </p>
        <AnimatedWords2
          title={"Building digital systems for modern brands."}
          style={`mb-10 flex w-full flex-row flex-wrap items-start pr-5 text-left ${monaSans.className} text-[clamp(58px,10vw,116px)] font-extrabold uppercase leading-[0.9em] text-[var(--pf-text)] md:mb-16`}
        />

        <div className="portfolio-surface overflow-hidden rounded-xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--pf-line)] px-5 py-4 md:px-7">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--pf-text)]" />
              <span className="h-2.5 w-2.5 rounded-full border border-[var(--pf-line)]" />
              <span className="h-2.5 w-2.5 rounded-full border border-[var(--pf-line)]" />
            </div>
            <p className="portfolio-muted font-sans text-[11px] font-semibold uppercase tracking-[0.18em]">
              Product / Web / Automation
            </p>
          </div>

          <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
            <div className="border-b border-[var(--pf-line)] p-6 md:p-8 lg:border-r lg:border-b-0 lg:p-10">
              <p className="portfolio-muted font-sans text-[12px] font-semibold uppercase tracking-[0.18em]">
                Current mode
              </p>
              <h3 className="portfolio-text mt-5 max-w-[740px] font-sans text-[30px] font-semibold leading-[1.08] md:text-[44px] lg:text-[56px]">
                Turning ideas into fast, scalable web experiences.
              </h3>
              <p className="portfolio-muted mt-6 max-w-[680px] font-sans text-[16px] leading-[1.8] md:text-[18px]">
                I work like a product partner, not just a page builder. I take
                messy requirements, turn them into clear interfaces, connect the
                right tools, and ship polished websites that are easy to use,
                update, and grow.
              </p>

              <div className="mt-10 grid gap-3 sm:grid-cols-4">
                {metrics.map(([code, label]) => (
                  <div
                    key={code}
                    className="rounded-lg border border-[var(--pf-line)] bg-[var(--pf-chip)] p-4"
                  >
                    <p className="portfolio-text font-sans text-[24px] font-semibold leading-none">
                      {code}
                    </p>
                    <p className="portfolio-muted mt-3 font-sans text-[11px] font-medium leading-[1.4]">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 md:p-7 lg:p-8">
              <div className="rounded-lg border border-[var(--pf-line)] bg-[var(--pf-bg-soft)] p-5">
                <div className="flex items-center justify-between">
                  <p className="portfolio-kicker font-sans text-[12px] font-bold uppercase tracking-[0.18em]">
                    Build Pipeline
                  </p>
                  <span className="rounded-full border border-[var(--pf-line)] px-3 py-1 font-sans text-[11px] text-[var(--pf-muted)]">
                    Live-ready
                  </span>
                </div>
                <div className="mt-6 grid gap-3">
                  {pipeline.map((step, index) => (
                    <div
                      key={step}
                      className="flex items-center gap-3 rounded-md border border-[var(--pf-line)] bg-[var(--pf-surface)] px-4 py-3"
                    >
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--pf-text)] font-sans text-[11px] font-semibold text-[var(--pf-bg)]">
                        {index + 1}
                      </span>
                      <p className="portfolio-text font-sans text-[14px] font-medium">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-lg border border-[var(--pf-line)] p-5">
                <p className="portfolio-muted font-sans text-[12px] font-semibold uppercase tracking-[0.18em]">
                  Deploy targets
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Vercel", "AWS", "DigitalOcean", "cPanel", "GitHub"].map(
                    (target) => (
                      <span
                        key={target}
                        className="rounded-full border border-[var(--pf-line)] px-3 py-2 font-sans text-[12px] text-[var(--pf-text)]"
                      >
                        {target}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {modules.map((module) => (
            <div
              key={module.title}
              className="portfolio-surface rounded-xl p-5"
            >
              <h3 className="portfolio-text font-sans text-[22px] font-semibold">
                {module.title}
              </h3>
              <p className="portfolio-muted mt-3 font-sans text-[14px] leading-[1.7]">
                {module.copy}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {module.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--pf-line)] bg-[var(--pf-chip)] px-3 py-1.5 font-sans text-[11px] text-[var(--pf-text)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
