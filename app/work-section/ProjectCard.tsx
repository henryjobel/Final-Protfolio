import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLink } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type ProjectCardProps = {
  index: number;
  total: number;
  name: string;
  description: string;
  technologies: string[];
  github: string;
  demo: string;
  image: string;
  available: boolean;
  type: string;
};

const ProjectCard = ({
  index,
  total,
  name,
  description,
  technologies,
  github,
  demo,
  image,
  available,
  type,
}: ProjectCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [90, 0]);
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [0.985, Math.max(0.96, 1 - (total - index - 1) * 0.008)]
  );
  const imageY = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const isEven = index % 2 === 0;
  const projectNumber = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      ref={cardRef}
      style={{ y, scale, zIndex: index + 1 }}
      className="project-stack-card portfolio-surface sticky top-16 mb-[16vh] grid h-[560px] w-full overflow-hidden rounded-[18px] p-3 md:top-20 md:mb-[18vh] md:h-[600px] md:p-4 lg:h-[620px] lg:grid-cols-[0.86fr_1.14fr]"
    >
      <div className="relative z-10 flex min-h-0 flex-col justify-between gap-6 p-4 sm:p-5 md:p-6 lg:p-7">
        <div>
          <div className="mb-8 flex items-center justify-between gap-4">
            <span className="portfolio-chip rounded-full px-3.5 py-2 font-sans text-[12px] font-semibold tracking-[0.04em]">
              Project {projectNumber}
            </span>
            <div className="flex items-center gap-3">
              {available ? (
                <>
                  {github && <Link
                    href={github}
                    target="_blank"
                    className="grid h-10 w-10 place-items-center rounded-full bg-[var(--pf-text)] text-[var(--pf-bg)] transition hover:scale-105 md:h-11 md:w-11"
                    aria-label="Open GitHub Repository"
                    data-blobity
                    data-blobity-radius="30"
                    data-blobity-offset-x="4"
                    data-blobity-offset-y="4"
                    data-blobity-magnetic="true"
                  >
                    <FontAwesomeIcon icon={faGithub} className="text-[18px]" />
                  </Link>}
                  {demo && <Link
                    href={demo}
                    target="_blank"
                    className="grid h-10 w-10 place-items-center rounded-full border border-[var(--pf-line)] bg-[var(--pf-bg-soft)] text-[var(--pf-text)] transition hover:scale-105 md:h-11 md:w-11"
                    aria-label="Open Live Demo"
                    data-blobity
                    data-blobity-radius="30"
                    data-blobity-offset-x="4"
                    data-blobity-offset-y="4"
                    data-blobity-magnetic="true"
                  >
                    <FontAwesomeIcon icon={faLink} className="text-[17px]" />
                  </Link>}
                </>
              ) : (
                <span className="portfolio-chip rounded-full px-4 py-2 font-sans text-[12px] font-semibold tracking-[0.04em]">
                  Coming Soon
                </span>
              )}
            </div>
          </div>

          <motion.h3
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.35, once: true }}
            transition={{
              duration: 0.65,
              delay: 0.06,
              ease: [0.44, 0, 0.22, 0.99],
            }}
            className="portfolio-text max-w-[560px] font-sans text-[38px] font-semibold leading-[1.02] tracking-normal sm:text-[48px] md:text-[56px] lg:text-[62px]"
          >
            {name}
          </motion.h3>
          <p className="portfolio-muted mt-5 max-w-[500px] font-sans text-[15px] font-normal leading-[1.7] md:text-[17px]">
            {description}
          </p>
        </div>

        <div className="relative z-10">
          <p className="portfolio-muted mb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.16em]">
            Built with
          </p>
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="portfolio-chip rounded-full px-3.5 py-2 font-sans text-[12px] font-medium tracking-normal"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`relative z-10 mt-2 flex min-h-[230px] overflow-hidden rounded-[14px] border border-[var(--pf-line)] bg-[var(--pf-bg-soft)] md:min-h-[280px] lg:mt-0 lg:min-h-0 ${
          isEven ? "justify-end" : "justify-start"
        }`}
      >
        <div className="bg-[var(--pf-surface)]/80 absolute left-5 top-5 z-10 rounded-full border border-[var(--pf-line)] px-3 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--pf-muted)] backdrop-blur">
          {type === "design" ? "Product Design" : "Web Development"}
        </div>
        <div className="pointer-events-none absolute right-5 top-5 font-sans text-[13px] font-medium text-[var(--pf-muted)]">
          0{index + 1} / 0{total}
        </div>
        {image ? (
          <motion.img
            src={image}
            alt={name}
            style={{ y: imageY }}
            className="project-stack-media relative z-10 m-auto max-h-[76%] w-[88%] object-contain sm:max-h-[78%] md:max-h-[80%] md:w-[86%] lg:max-h-[82%] lg:w-[88%]"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ amount: 0.35, once: true }}
            transition={{
              duration: 0.85,
              delay: 0.08,
              ease: [0.44, 0, 0.22, 0.99],
            }}
          />
        ) : (
          <div className="portfolio-chip relative z-10 grid h-full min-h-[280px] w-full place-items-center rounded-md text-[13px] font-bold uppercase tracking-[0.16em]">
            Preview Soon
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
