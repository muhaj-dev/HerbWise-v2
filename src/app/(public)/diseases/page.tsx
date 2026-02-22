"use client";
// Client Component: needs search state and filtering interactivity

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Bug } from "lucide-react";
import { SearchBar } from "@/components/ui/search-bar";
import { Badge } from "@/components/ui/badge";

const diseases = [
  {
    name: "Gingivitis",
    description: "A common and mild form of gum disease that causes irritation, redness and swelling.",
    slug: "gingivitis",
    category: "Oral Health",
    symptoms: 6,
    remedies: 4,
  },
  {
    name: "Common Cold",
    description: "A viral infection of the upper respiratory tract affecting the nose and throat.",
    slug: "common-cold",
    category: "Respiratory",
    symptoms: 7,
    remedies: 5,
  },
  {
    name: "Influenza",
    description: "A viral infection that attacks your respiratory system.",
    slug: "influenza",
    category: "Respiratory",
    symptoms: 7,
    remedies: 3,
  },
  {
    name: "Insomnia",
    description: "A sleep disorder in which you have trouble falling and/or staying asleep.",
    slug: "insomnia",
    category: "Neurological",
    symptoms: 4,
    remedies: 6,
  },
  {
    name: "Eczema",
    description: "A condition that causes inflamed, itchy, cracked, and rough patches on the skin.",
    slug: "eczema",
    category: "Skin",
    symptoms: 5,
    remedies: 4,
  },
];

export default function DiseasesPage() {
  const [search, setSearch] = useState("");

  const filtered = diseases.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="space-y-4 mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          Disease Index
        </h1>
        <p className="text-dark-400 max-w-xl">
          Browse our comprehensive index of diseases and discover natural remedies that may help.
        </p>
      </div>

      <SearchBar
        placeholder="Search diseases by name or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        containerClassName="mb-8"
      />

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((disease) => (
          <Link
            key={disease.slug}
            href={`/diseases/${disease.slug}`}
            className="group flex gap-4 rounded-xl border border-surface-border bg-surface p-6 hover-lift"
          >
            <div className="shrink-0 w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center">
              <Bug className="h-5 w-5 text-red-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-white group-hover:text-primary transition-colors">
                  {disease.name}
                </h3>
                <Badge>{disease.category}</Badge>
              </div>
              <p className="text-sm text-dark-400 line-clamp-2 mb-3">
                {disease.description}
              </p>
              <div className="flex items-center gap-4 text-xs text-dark-500">
                <span>{disease.symptoms} symptoms</span>
                <span>{disease.remedies} remedies</span>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-dark-500 group-hover:text-primary shrink-0 self-center" />
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-dark-400">No diseases found matching your search.</p>
        </div>
      )}
    </div>
  );
}

