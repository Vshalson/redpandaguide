import type { Metadata } from "next";
import ClientPage from "./page-client";

export const metadata: Metadata = {
  alternates: { canonical: "/blog/" },
  
  title: "Blog — Notes from Guangzhou",
  description: "What I learned studying Mandarin, what I got wrong, and what it actually cost. Honest field notes on living and studying Chinese in China as a student.",
  openGraph: {
    images: [{ url: "/og/blog.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <ClientPage />;
}
