"use client";
import { useEffect, useState } from "react";
import ReviewCard from "./ReviewCard";
import AnimatedWords2 from "../animations/AnimatedWords2";
import { monaSans } from "../fonts/monaSans";
import AnimatedBody from "../animations/AnimatedBody";
import { motion } from "framer-motion";
import hireMe from "../../public/hiremeoncontra-dark.webp";
import Image from "next/image";
import localReviews from "../../data/reviews.json";

type Review = {
  id: string;
  name: string;
  role: string;
  company: string;
  profileImg: string;
  testimonial: string;
};

const Reviews = () => {
  const [reviews, setReviews] = useState<Review[]>(localReviews as Review[]);

  useEffect(() => {
    fetch("/api/reviews")
      .then((r) => {
        if (!r.ok) throw new Error("Could not load reviews");
        return r.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setReviews(data);
      })
      .catch(() => {});
  }, []);

  return (
    <section className="portfolio-section z-10 flex w-full flex-col items-center justify-center py-20 md:py-24 lg:py-28">
      <div
        className={`relative mb-12 flex w-[90%] max-w-[1200px] flex-col items-start justify-between gap-6 text-[var(--pf-text)] md:mb-16 lg:flex-row lg:items-end`}
      >
        <div>
          <p className="portfolio-kicker mb-4 text-[13px] font-bold uppercase tracking-[0.28em]">
            Social Proof
          </p>
          <AnimatedWords2
            title={"Testimonials"}
            style={`flex max-w-[1120px] flex-row flex-wrap items-start text-left pr-5 ${monaSans.className} font-extrabold uppercase leading-[0.9em] text-[var(--pf-text)] text-[clamp(58px,10vw,116px)]`}
          />
        </div>
        <AnimatedBody
          text="Real Stories from Clients and Collaborators Who Have Experienced My Work Firsthand"
          className="portfolio-muted max-w-[460px] text-left text-[14px] font-semibold uppercase leading-relaxed md:text-[16px] lg:text-right"
        />
      </div>
      <motion.div className="grid w-[90%] max-w-[1200px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review, index) => (
          <ReviewCard
            key={review.id}
            name={review.name}
            role={review.role}
            company={review.company}
            profileImg={review.profileImg}
            testimonial={review.testimonial}
            index={index}
          />
        ))}
      </motion.div>

      <motion.a
        initial={{ opacity: 0, y: 20 }}
        whileInView={{
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.7,
            delay: 0.1,
            ease: [0.44, 0, 0.22, 0.99],
          },
        }}
        viewport={{ amount: "some", once: true }}
        href="https://contra.com/henryjobel?utm_campaign=social_sharing&utm_medium=independent_share&utm_source=copy_link"
        target="_blank"
        className="portfolio-surface mt-10 mb-0 rounded-full px-5 py-3 transition hover:-translate-y-0.5 sm:mt-16"
      >
        <Image src={hireMe} alt={"hire me"} className="w-full max-w-[260px]" />
      </motion.a>
    </section>
  );
};

export default Reviews;
