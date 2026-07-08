import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface GuideCardProps {
  href: string;
  title: string;
  description: string;
  featured?: boolean;
}

export function GuideCard({ href, title, description, featured }: GuideCardProps) {
  return (
    <Link
      href={href}
      className={`group block rounded-lg bg-cream p-6 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 ${
        featured ? "border-l-4 border-teal" : ""
      }`}
    >
      <h3 className="font-serif text-xl text-charcoal mb-2 group-hover:text-teal transition-colors">
        {title}
      </h3>
      <p className="text-sm text-warm-gray leading-relaxed mb-4">{description}</p>
      <span className="inline-flex items-center gap-1 text-sm font-medium text-teal">
        Read <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </span>
    </Link>
  );
}
