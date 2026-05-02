import slash from "../../public/review-slash.svg";
import Image from "next/image";
import { motion } from "framer-motion";
import "../globals.css";

type ReviewCardProps = {
  name: string;
  role: string;
  company: string;
  profileImg: string;
  testimonial: string;
  index: number;
};

const ReviewCard = ({
  name,
  role,
  company,
  profileImg,
  testimonial,
  index,
}: ReviewCardProps) => {
  const abbreviateName = (name: string): string => {
    const parts = name.split(" ");
    if (parts.length < 2) return name;
    return `${parts[0]} ${parts[1][0]}.`;
  };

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
      className="portfolio-surface group relative flex min-h-[360px] w-full flex-col items-start justify-between rounded-lg p-[26px] transition duration-300 hover:-translate-y-1 sm:min-h-[390px] lg:min-h-[380px]"
    >
      <Image
        src={slash}
        alt="quote"
        className="absolute top-[28px] left-[26px] w-[44px] opacity-50 transition group-hover:opacity-80"
      />

      <p className="portfolio-text mt-12 text-[17px] font-[500] leading-relaxed tracking-wide">
        {testimonial}
      </p>

      <div className="mt-8 flex gap-3">
        <img
          src={profileImg}
          alt={name}
          className="h-[46px] w-[46px] rounded-full border border-[var(--pf-line)] object-cover grayscale transition group-hover:grayscale-0"
        />
        <div className="flex flex-col gap-1 pr-7">
          <h3 className="portfolio-text w-[176px] text-[22px] font-bold uppercase leading-[20.7px]">
            {abbreviateName(name)}
          </h3>
          <p className="portfolio-muted text-sm font-[500] leading-[16px]">
            {role} @ {company}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ReviewCard;
