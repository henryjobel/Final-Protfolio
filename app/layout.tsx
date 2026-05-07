import "./globals.css";
import { ReactNode } from "react";
import type { Metadata } from "next";
import { Syne } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

const syne = Syne({
  subsets: ["latin"],
  display: "block",
  weight: ["400", "500", "600", "700", "800"],
});

const BASE_URL = "https://henryjobel.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Henry Jobel — Frontend Engineer & Web Designer",
    template: "%s — Henry Jobel",
  },
  description:
    "Henry Jobel is a Frontend Engineer and Web Designer based in Dhaka, Bangladesh. Specializing in React, Next.js, and crafting high-converting websites for SaaS, Web3 & AI startups.",
  generator: "Next.js",
  applicationName: "Henry Jobel Portfolio",
  authors: [{ name: "Henry Jobel", url: BASE_URL }],
  creator: "Henry Jobel",
  publisher: "Henry Jobel",
  keywords: [
    "Henry Jobel",
    "frontend engineer",
    "web designer",
    "frontend developer",
    "React developer",
    "Next.js developer",
    "freelance developer",
    "freelance frontend developer",
    "UI UX developer",
    "web developer Bangladesh",
    "frontend developer Dhaka",
    "portfolio",
    "JavaScript developer",
    "TypeScript developer",
    "Tailwind CSS",
    "SaaS website developer",
    "landing page developer",
  ],
  colorScheme: "dark",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Henry Jobel — Frontend Engineer & Web Designer",
    description:
      "Henry Jobel is a Frontend Engineer and Web Designer based in Dhaka, Bangladesh. Specializing in React, Next.js, and crafting high-converting websites for SaaS, Web3 & AI startups.",
    url: BASE_URL,
    siteName: "Henry Jobel",
    images: [
      {
        url: "https://i.ibb.co/rxffGP8/henry-picture.png",
        width: 1200,
        height: 630,
        alt: "Henry Jobel — Frontend Engineer & Web Designer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Henry Jobel — Frontend Engineer & Web Designer",
    description:
      "Henry Jobel is a Frontend Engineer and Web Designer based in Dhaka, Bangladesh. Specializing in React, Next.js, and high-converting websites.",
    creator: "@jobelhenry__",
    images: ["https://i.ibb.co/rxffGP8/henry-picture.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
  verification: {
    google: "",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Henry Jobel",
  url: BASE_URL,
  image: "https://i.ibb.co/rxffGP8/henry-picture.png",
  sameAs: [
    "https://github.com/jobelhenry",
    "https://www.linkedin.com/in/henryjoy",
    "https://twitter.com/jobelhenry__",
    "https://contra.com/henryjobel",
  ],
  jobTitle: "Frontend Engineer & Web Designer",
  description:
    "Frontend Engineer and Web Designer based in Dhaka, Bangladesh, specializing in React, Next.js, and high-converting websites for SaaS, Web3 & AI startups.",
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "UI/UX Design",
    "Web Development",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  email: "henryjoy15@gmail.com",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${syne.className} scroll-smooth scrollbar-thin scrollbar-track-[#0E1016] scrollbar-thumb-[#212531]`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
