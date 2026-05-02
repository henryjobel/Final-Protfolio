import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedBody from "../animations/AnimatedBody";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <motion.section
      className="portfolio-section h-[15vh] w-full items-center justify-center pt-10 font-bold uppercase md:h-[20vh] md:py-16 lg:h-[10vh] lg:pt-6 lg:pb-0"
      initial="initial"
      animate="animate"
    >
      <motion.div className="portfolio-muted mx-auto flex w-[90%] flex-row items-center justify-between text-center text-[12px] sm:text-[12px] md:text-[14px] lg:max-w-[1200px] lg:text-[14px]">
        <AnimatedBody text={`Copyright ${year}`} className={"m-0 p-0"} />
        <div className="flex flex-col sm:flex-row  sm:gap-1 md:gap-2">
          <AnimatedBody
            text={"Design & Development by"}
            className={"m-0 p-0"}
          />
          <Link
            href="https://github.com/henryjobel"
            target="_blank"
            aria-label="Henry Jobel's GitHub Profile"
          >
            <span className="underline underline-offset-2 hover:no-underline">
              <AnimatedBody text={"Henry Jobel"} className={"m-0 p-0"} />
            </span>{" "}
          </Link>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Footer;
