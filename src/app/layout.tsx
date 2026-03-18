import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clingstone Recruitment — Australia's Trusted Recruitment Partner",
  description:
    "Clingstone Recruitment connects top talent with leading Australian businesses. Specialising in permanent, contract and executive recruitment across construction, trades, technology, and more.",
  keywords: [
    "recruitment agency Australia",
    "hiring Melbourne",
    "staffing solutions",
    "executive search",
    "contract recruitment",
    "permanent placement",
    "trades recruitment",
    "construction staffing",
  ],
  authors: [{ name: "Clingstone Recruitment" }],
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://clingstonerecruitment.com.au",
    siteName: "Clingstone Recruitment",
    title: "Clingstone Recruitment — Australia's Trusted Recruitment Partner",
    description:
      "Connecting top talent with leading Australian businesses. Permanent, contract & executive recruitment specialists.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clingstone Recruitment — Australia's Trusted Recruitment Partner",
    description: "Connecting top talent with leading Australian businesses.",
  },
  robots: { index: true, follow: true },
  metadataBase: new URL("https://clingstonerecruitment.com.au"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EmploymentAgency",
              name: "Clingstone Recruitment",
              url: "https://clingstonerecruitment.com.au",
              description:
                "Expert recruitment agency connecting top talent with leading Australian businesses.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Melbourne",
                addressRegion: "VIC",
                addressCountry: "AU",
              },
              telephone: "+61-3-XXXX-XXXX",
              email: "info@clingstonerecruitment.com.au",
              areaServed: { "@type": "Country", name: "Australia" },
            }),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
