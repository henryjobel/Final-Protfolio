"use client";
import Hero from "./hero-section/Hero";
import useBlobity from "blobity/lib/react/useBlobity";
import { useEffect, useState } from "react";
import PreLoader from "./animations/PreLoader/PreLoader";
import { initialBlobityOptions } from "./utils/BlobityConfig";
import NavBar from "./navbar/NavBar";

import dynamic from "next/dynamic";
import Reviews from "./reviews-section/ReviewGrid";
const Work = dynamic(() => import("./work-section/Work"));
const TechMarquee = dynamic(() => import("./tech-section/TechMarquee"));
const About = dynamic(() => import("./about-section/About"));
const Blog = dynamic(() => import("./blog-section/BlogGrid"));
const Contact = dynamic(() => import("./contact-section/Contact"));
const Footer = dynamic(() => import("./footer/Footer"));

type PortfolioTheme = "night" | "day";

export default function Home() {
  const blobityInstance = useBlobity(initialBlobityOptions);
  const [portfolioTheme, setPortfolioTheme] = useState<PortfolioTheme>("night");

  useEffect(() => {
    if (blobityInstance.current) {
      // @ts-ignore for debugging purposes or playing around
      window.blobity = blobityInstance.current;
    }
  }, [blobityInstance]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
    });
  }, []);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("portfolio-theme");
    if (storedTheme === "day" || storedTheme === "night") {
      setPortfolioTheme(storedTheme);
    }
  }, []);

  const togglePortfolioTheme = () => {
    setPortfolioTheme((currentTheme) => {
      const nextTheme = currentTheme === "night" ? "day" : "night";
      window.localStorage.setItem("portfolio-theme", nextTheme);
      return nextTheme;
    });
  };

  return (
    <>
      <PreLoader />

      <NavBar />

      <main className="flex flex-col items-center justify-center">
        <Hero />
        <div
          className="portfolio-theme w-full"
          data-portfolio-theme={portfolioTheme}
        >
          <Work theme={portfolioTheme} onToggleTheme={togglePortfolioTheme} />
          <TechMarquee />
          <Reviews />
          <About />
          <Blog />
          <Contact />
          <Footer />
        </div>
      </main>
    </>
  );
}
