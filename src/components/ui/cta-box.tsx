import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CTABoxProps {
  headline: string;
  description: string;
  buttonText: string;
  href: string;
}

export function CTABox({ headline, description, buttonText, href }: CTABoxProps) {
  return (
    <div className="rounded-xl bg-cream border border-stone p-8 sm:p-10 my-10">
      <h3 className="font-serif text-2xl text-charcoal mb-3">{headline}</h3>
      <p className="text-warm-gray mb-6 max-w-lg">{description}</p>
      <Link
        href={href}
        className="inline-flex items-center gap-2 rounded-md bg-teal px-5 py-2.5 text-sm font-medium text-ivory hover:bg-deep-ink transition-all hover:-translate-y-0.5 shadow-md hover:shadow-lg"
      >
        {buttonText}
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
