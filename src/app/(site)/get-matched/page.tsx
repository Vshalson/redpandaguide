import type { Metadata } from "next";
import ClientPage from "./page-client";

export const metadata: Metadata = {
  alternates: { canonical: "/get-matched/" },
  
  title: "Get Matched — Find the Right School & City",
  description: "Tell us what you are looking for and we will match you with the best Chinese language schools, cities, and visa paths tailored specifically to your goals.",
  openGraph: {
    images: [{ url: "/og/get-matched.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <ClientPage />;
}
