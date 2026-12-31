import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { DigitalCore } from "@/components/ui/DigitalCore";
import { JsonLd } from "@/components/seo/JsonLd";
import { BUSINESS_PROFILE, SITE_URL } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#020617",
};

export const metadata: Metadata = {
  title: {
    default: "PixelCult — Custom Websites, Web Apps & Mobile Apps in Bengaluru",
    template: "%s | PixelCult",
  },
  description: BUSINESS_PROFILE.description,
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  keywords: [
    "PixelCult",
    "web development Bangalore",
    "full-stack web application development",
    "custom website design",
    "3D WebGL website development",
    "native Android app development",
    "AI integration and offline LLM",
    "NextSkills",
    "technical training and certification",
    "final year college project mentorship",
    "CampusIQ",
  ],
  authors: [{ name: "PixelCult", url: SITE_URL }],
  creator: "PixelCult",
  publisher: "PixelCult",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "PixelCult",
    title: "PixelCult — Custom websites, web apps, and mobile apps built in Bengaluru",
    description: BUSINESS_PROFILE.description,
    images: [
      {
        url: "/bglogo.png",
        width: 512,
        height: 512,
        alt: "PixelCult Logo",
      },
      {
        url: "/projects/apex1.png",
        width: 1200,
        height: 630,
        alt: "PixelCult Featured Web Application Deployment",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@PixelCult_in",
    creator: "@PixelCult_in",
    title: "PixelCult — Custom websites, web apps, and mobile apps built in Bengaluru",
    description: BUSINESS_PROFILE.description,
    images: ["/projects/apex1.png"],
  },
  icons: {
    icon: "/bglogo.png",
    shortcut: "/bglogo.png",
    apple: "/bglogo.png",
  },
  verification: {
    google: "YbFEAU-9qLLGzmD8zLPSHJXhMep6haMsQznSWvTJb1c",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_URL}/#organization`,
      name: BUSINESS_PROFILE.name,
      legalName: BUSINESS_PROFILE.legalName,
      alternateName: BUSINESS_PROFILE.alternateName,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: BUSINESS_PROFILE.logo,
      },
      image: BUSINESS_PROFILE.ogImage,
      description: BUSINESS_PROFILE.description,
      email: BUSINESS_PROFILE.email,
      telephone: BUSINESS_PROFILE.phoneE164,
      address: {
        "@type": "PostalAddress",
        addressLocality: BUSINESS_PROFILE.city,
        addressRegion: BUSINESS_PROFILE.region,
        addressCountry: BUSINESS_PROFILE.country,
      },
      areaServed: [
        { "@type": "City", name: "Bengaluru" },
        { "@type": "Country", name: "India" },
        "Worldwide",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: BUSINESS_PROFILE.phoneE164,
          email: BUSINESS_PROFILE.email,
          contactType: "customer service",
          availableLanguage: ["English"],
        },
      ],
      sameAs: BUSINESS_PROFILE.sameAs,
      knowsAbout: BUSINESS_PROFILE.servicesSummary,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: BUSINESS_PROFILE.name,
      description: BUSINESS_PROFILE.description,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600&family=Outfit:wght@300;400;600;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body 
        className="relative min-h-full w-full max-w-full bg-background text-foreground grain"
        suppressHydrationWarning
      >
        <JsonLd data={organizationSchema} />
        <DigitalCore />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
