import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { motion } from "framer-motion";
import "../globals.css";

type BlogCardProps = {
  title: string;
  image: string;
  url: string;
  date: string;
  available: boolean;
  index: number;
};

const BlogCard = ({
  title,
  image,
  url,
  date,
  available,
  index,
}: BlogCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.7,
          delay: 0.1 * index,
          ease: [0.44, 0, 0.22, 0.99],
        },
      }}
      viewport={{ amount: "some", once: true }}
      className="portfolio-surface group relative flex h-[430px] w-full flex-col items-center justify-start rounded-lg p-4 transition duration-300 hover:-translate-y-1"
    >
      <div className="h-full w-full">
        <div className="h-[58%] w-full overflow-hidden rounded-md">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <p className="portfolio-kicker mt-5 text-[11px] font-bold uppercase tracking-[0.18em]">
          {available ? date : "Coming Soon"}
        </p>
        <h3 className="portfolio-text mt-3 text-[28px] uppercase leading-[0.95em] line-clamp-3">
          {title}
        </h3>
      </div>

      <div className="absolute bottom-5 left-4 right-4 flex items-center justify-between text-[14px] font-bold">
        {available ? (
          <>
            <p className="portfolio-muted uppercase tracking-[0.12em]">
              Read article
            </p>
            <Link
              href={url}
              className="rounded-full"
              aria-label="Open Blog Post"
            >
              <FontAwesomeIcon
                icon={faArrowRight}
                className="w-[18px] rounded-full bg-[var(--pf-text)] p-3 text-[18px] text-[var(--pf-bg)] transition group-hover:translate-x-1 md:w-[20px] md:text-[20px]"
                data-blobity
                data-blobity-radius="30"
                data-blobity-offset-x="4"
                data-blobity-offset-y="4"
                data-blobity-magnetic="false"
              />
            </Link>
          </>
        ) : (
          <>
            <p className="portfolio-muted uppercase tracking-[0.12em]">
              Drafting
            </p>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default BlogCard;
