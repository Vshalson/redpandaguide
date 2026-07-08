import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/providers/motion-config";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/data/site";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://redpandaguide.com"),
  title: {
    default: "Red Panda Guide | Your Friendly Guide to Learning Chinese & Studying in China",
    template: "%s | Red Panda Guide",
  },
  description:
    "The independent, no-fluff resource for learning Mandarin and studying in China on a student visa. Honest school comparisons, real cost data, visa walkthroughs, and city guides — written from Guangzhou by someone still doing it. Brought to you by Red Panda Guide.",
  keywords: [
    "learn Chinese",
    "study in China",
    "Mandarin",
    "student visa China",
    "X2 visa",
    "X1 visa",
    "HSK",
    "language school China",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Red Panda Guide",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,600,700&display=swap"
          rel="stylesheet"
        />
        {process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN && (
          <script
            defer
            data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN}
            src={process.env.NEXT_PUBLIC_PLAUSIBLE_SRC || "https://plausible.io/js/script.js"}
          />
        )}
      </head>
      <body className="min-h-full flex flex-col bg-parchment text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-4 focus:left-4 focus:px-4 focus:py-2 focus:bg-terra focus:text-ivory focus:rounded"
        >
          Skip to content
        </a>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: site.name,
            url: site.url,
            logo: `${site.url}/favicon.svg`,
            description: site.tagline,
            email: site.contact.email,
            founder: { "@type": "Person", name: site.author.name },
          }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
