import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CityCard {
  name: string;
  tagline: string;
  cost: string;
  href: string;
}

interface CityComparisonStripProps {
  cities: CityCard[];
  title?: string;
}

export function CityComparisonStrip({ cities, title = "Compare Other Cities" }: CityComparisonStripProps) {
  return (
    <div className="my-12 pt-8 border-t border-stone">
      <p className="text-xs font-medium uppercase tracking-wider text-pale-ash mb-6">
        {title}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cities.map((city) => (
          <Link
            key={city.name}
            href={city.href}
            className="group block rounded-lg bg-cream p-5 border border-stone hover:border-teal hover:shadow-md transition-all hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-serif text-lg text-charcoal group-hover:text-teal transition-colors">
                {city.name}
              </h4>
              <span className="text-xs font-medium text-pale-ash">{city.cost}</span>
            </div>
            <p className="text-sm text-warm-gray mb-3">{city.tagline}</p>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-teal">
              Read guide <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
