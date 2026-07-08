"use client";

import { PillarHero } from "@/components/sections/pillar-hero";
import Link from "next/link";
import { motion } from "framer-motion";

const cities = [
  {
    name: "Guangzhou",
    tagline: "Affordable, Authentic, Underrated",
    cost: "$",
    href: "/cities/guangzhou/",
    stats: { rent: "$300/mo", food: "$150/mo", transport: "$30/mo" },
  },
  {
    name: "Foshan",
    tagline: "Quiet, Local, Budget-Friendly",
    cost: "$",
    href: "/cities/foshan/",
    stats: { rent: "$250/mo", food: "$120/mo", transport: "$20/mo" },
  },
  {
    name: "Shenzhen",
    tagline: "Modern, Tech Hub, Expensive",
    cost: "$$",
    href: "/cities/shenzhen/",
    stats: { rent: "$500/mo", food: "$200/mo", transport: "$40/mo" },
  },
  {
    name: "Zhuhai",
    tagline: "Coastal, Relaxed, Near Macau",
    cost: "$$",
    href: "/cities/zhuhai/",
    stats: { rent: "$450/mo", food: "$180/mo", transport: "$25/mo" },
  },
  {
    name: "Chengdu",
    tagline: "Laid-Back, Great Food, Growing",
    cost: "$",
    href: "/cities/chengdu/",
    stats: { rent: "$280/mo", food: "$140/mo", transport: "$25/mo" },
  },
  {
    name: "Kunming",
    tagline: "Spring Weather, Diverse, Quiet",
    cost: "$",
    href: "/cities/kunming/",
    stats: { rent: "$220/mo", food: "$110/mo", transport: "$20/mo" },
  },
  {
    name: "Shanghai",
    tagline: "International, Expensive, Fast",
    cost: "$$$",
    href: "/cities/shanghai/",
    stats: { rent: "$700/mo", food: "$250/mo", transport: "$50/mo" },
  },
  {
    name: "Beijing",
    tagline: "Historic, Political, Harsh Winters",
    cost: "$$$",
    href: "/cities/beijing/",
    stats: { rent: "$650/mo", food: "$230/mo", transport: "$40/mo" },
  },
];

export default function CitiesPage() {
  return (
    <div>
      <PillarHero
        headline="Choose Your City"
        subheadline="Honest comparisons of cost, lifestyle, and language environment across 8 Chinese cities."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Cities" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cities.map((city, i) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: i * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Link
                href={city.href}
                className="group block rounded-lg bg-cream overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 hover:rotate-[1deg]"
              >
                <div className="aspect-[16/10] bg-stone/30 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-stone/40 to-cream group-hover:scale-[1.02] transition-transform duration-500" />
                  <div className="absolute bottom-3 left-3">
                    <span className="inline-block rounded-full bg-parchment/90 px-2 py-0.5 text-xs font-medium text-charcoal">
                      {city.cost}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl text-charcoal mb-1 group-hover:text-teal transition-colors">
                    {city.name}
                  </h3>
                  <p className="text-sm text-warm-gray mb-4">{city.tagline}</p>
                  <div className="grid grid-cols-3 gap-2 text-xs text-pale-ash">
                    <div>
                      <p className="font-medium text-warm-gray">{city.stats.rent}</p>
                      <p>Rent</p>
                    </div>
                    <div>
                      <p className="font-medium text-warm-gray">{city.stats.food}</p>
                      <p>Food</p>
                    </div>
                    <div>
                      <p className="font-medium text-warm-gray">{city.stats.transport}</p>
                      <p>Transit</p>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
