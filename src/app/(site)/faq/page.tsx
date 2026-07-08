import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { faqs } from "@/data/faqs";
import ClientPage from "./page-client";

export const metadata: Metadata = {
  alternates: { canonical: "/faq/" },
  
  title: "FAQ — Learn Chinese in China",
  description: "Real answers to common questions about Chinese student visas, living costs, city comparisons, and studying Mandarin. Honest advice from personal experience.",
  openGraph: {
    images: [{ url: "/og/faq.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.a,
            },
          })),
        }}
      />
      <ClientPage />
    </>
  );
}
