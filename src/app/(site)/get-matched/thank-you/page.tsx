import type { Metadata } from "next";
import ClientPage from "./page-client";

export const metadata: Metadata = {
  alternates: { canonical: "/get-matched/thank-you/" },
  
  title: "Thank You — We Will Be in Touch",
  description: "Your request has been received. We will review your study goals and personal preferences, then send a personalized school and city recommendation to your email.",
  openGraph: {
    images: [{ url: "/og/get-matched-thank-you.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <ClientPage />;
}
