import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://jobelhenry.com"),
  title: { default: "Jobel Henry — Full Stack Developer | SaaS, Web Apps & Websites", template: "%s | Jobel Henry" },
  description: "Jobel Henry (Henry Joy Saha) is a full stack developer with 7+ years of experience building SaaS MVPs, web apps, dashboards and business websites with React, Next.js, Node.js and WordPress for startups and businesses worldwide.",
  keywords: ["Jobel Henry","full stack developer","Next.js developer","React developer","SaaS MVP development","web app development","WordPress developer"],
  authors: [{ name: "Jobel Henry", url: "https://jobelhenry.com" }],
  alternates: { canonical: "https://jobelhenry.com" },
  openGraph: { title: "Jobel Henry — Full Stack Developer", description: "I build SaaS MVPs, web apps and websites for startups and businesses worldwide.", url: "https://jobelhenry.com", siteName: "Jobel Henry", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: "Jobel Henry — Full Stack Developer", description: "SaaS MVPs, web apps and websites with React, Next.js and Node.js." },
  robots: { index: true, follow: true },
};

const personSchema = {
  "@context": "https://schema.org", "@type": "Person", name: "Jobel Henry", alternateName: "Henry Joy Saha",
  url: "https://jobelhenry.com", email: "mailto:jhobelsaha@gmail.com", jobTitle: "Full Stack Developer",
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
  worksFor: [{ "@type": "Organization", name: "Moonu Tech Solution", url: "https://www.moonutechsolution.com" }],
  sameAs: ["https://www.facebook.com/jobelhenryy/","https://www.fiverr.com/henryjobel","https://www.moonutechsolution.com","https://www.linkedin.com/in/henryjoy","https://github.com/henryjobel"],
  knowsAbout: ["React","Next.js","Node.js","WordPress","WooCommerce","Shopify","Laravel","React Native","SaaS development"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        {children}
      </body>
    </html>
  );
}
