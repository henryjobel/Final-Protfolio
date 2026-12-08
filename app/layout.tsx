import "./globals.css";
import { ReactNode } from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";
import { getSettings } from "@/lib/db";

const syne = localFont({
  src: [
    { path: "./fonts/syne/Syne-Regular.ttf",   weight: "400" },
    { path: "./fonts/syne/Syne-Medium.ttf",    weight: "500" },
    { path: "./fonts/syne/Syne-SemiBold.ttf",  weight: "600" },
    { path: "./fonts/syne/Syne-Bold.ttf",      weight: "700" },
    { path: "./fonts/syne/Syne-ExtraBold.ttf", weight: "800" },
  ],
  display: "block",
});

const BASE_URL = "https://henryjobel.vercel.app";
const GOOGLE_SITE_VERIFICATION = "EkgHXVw6zx_Dhk0DRH88KOKgOS0O9hUcokzBGOU2D4E";

const defaultSeo = {
  metaTitle: "Henry Jobel — Frontend Engineer & Web Designer",
  metaDescription:
    "Henry Jobel is a Frontend Engineer and Web Designer based in Dhaka, Bangladesh. Specializing in React, Next.js, and crafting high-converting websites for SaaS, Web3 & AI startups.",
  keywords:
    "Henry Jobel, frontend engineer, web designer, React developer, Next.js developer, freelance frontend developer, web developer Bangladesh, frontend developer Dhaka",
  ogImage: "https://i.ibb.co/rxffGP8/henry-picture.png",
  googleAnalyticsId: "",
  googleVerification: "",
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings().catch(() => null);
  const seo = { ...defaultSeo, ...(settings?.seo ?? {}) };

  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: seo.metaTitle,
      template: `%s — Henry Jobel`,
    },
    description: seo.metaDescription,
    generator: "Next.js",
    applicationName: "Henry Jobel Portfolio",
    authors: [{ name: "Henry Jobel", url: BASE_URL }],
    creator: "Henry Jobel",
    publisher: "Henry Jobel",
    keywords: seo.keywords.split(",").map((k) => k.trim()).filter(Boolean),
    colorScheme: "dark",
    alternates: { canonical: BASE_URL },
    verification: {
      google: seo.googleVerification || GOOGLE_SITE_VERIFICATION,
    },
    openGraph: {
      title: seo.metaTitle,
      description: seo.metaDescription,
      url: BASE_URL,
      siteName: "Henry Jobel",
      images: [{ url: seo.ogImage, width: 1200, height: 630, alt: "Henry Jobel" }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.metaTitle,
      description: seo.metaDescription,
      creator: "@jobelhenry__",
      images: [seo.ogImage],
    },
    robots: {
      index: true,
      follow: true,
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
  };
}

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
    "Frontend Engineer and Web Designer based in Dhaka, Bangladesh, specializing in React, Next.js, and high-converting websites.",
  knowsAbout: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "UI/UX Design"],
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

export default async function RootLayout({ children }: RootLayoutProps) {
  const settings = await getSettings().catch(() => null);
  const gaId = settings?.seo?.googleAnalyticsId || "";

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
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
