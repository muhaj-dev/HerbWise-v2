"use client";
// Client Component: needs search state and filtering interactivity

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Shield } from "lucide-react";
import { SearchBar } from "@/components/ui/search-bar";
import { Badge } from "@/components/ui/badge";

const categories = [
  "All",
  "Immunity",
  "Digestive",
  "Respiratory",
  "Stress Relief",
  "Skin Care",
  "Anti-inflammatory",
  "Oral Health",
];

const remedies = [
  {
    name: "Echinacea",
    scientific: "Echinacea purpurea",
    description: "Often used to boost the immune system and fight the common cold. Rich in antioxidants and alkamides.",
    slug: "echinacea",
    category: "Immunity",
  },
  {
    name: "Ginger Root",
    scientific: "Zingiber officinale",
    description: "A powerful root that soothes digestion, reduces nausea, and fights inflammation throughout the body.",
    slug: "ginger-root",
    category: "Digestive",
  },
  {
    name: "Lavender",
    scientific: "Lavandula angustifolia",
    description: "Known for its calming fragrance, lavender helps reduce stress, anxiety, and promotes better sleep quality.",
    slug: "lavender",
    category: "Stress Relief",
  },
  {
    name: "Turmeric",
    scientific: "Curcuma longa",
    description: "Contains curcumin, a compound with powerful anti-inflammatory and antioxidant effects.",
    slug: "turmeric",
    category: "Anti-inflammatory",
  },
  {
    name: "Peppermint",
    scientific: "Mentha piperita",
    description: "Widely used for digestive problems including gas, bloating, and indigestion.",
    slug: "peppermint",
    category: "Digestive",
  },
  {
    name: "Chamomile",
    scientific: "Matricaria chamomilla",
    description: "A gentle herb known for promoting relaxation and improving sleep quality naturally.",
    slug: "chamomile",
    category: "Stress Relief",
  },
];

export default function RemediesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = remedies.filter((r) => {
    const matchesSearch =
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.scientific.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || r.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Header */}
      <div className="space-y-4 mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          Browse Remedies
        </h1>
        <p className="text-dark-400 max-w-xl">
          Explore our curated collection of herbal remedies backed by traditional
          wisdom and modern research.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="space-y-4 mb-10">
        <SearchBar
          placeholder="Search remedies by name or scientific name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-primary text-dark-950"
                  : "bg-surface-lighter text-dark-300 hover:bg-surface-border border border-surface-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((remedy) => (
          <Link
            key={remedy.slug}
            href={`/remedies/${remedy.slug}`}
            className="group rounded-xl border border-surface-border bg-surface overflow-hidden hover-lift"
          >
            <div className="h-44 bg-gradient-to-br from-primary/20 via-surface-lighter to-surface-light relative">
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <Shield className="h-14 w-14 text-primary" />
              </div>
              <div className="absolute top-3 left-3">
                <Badge variant="success">{remedy.category}</Badge>
              </div>
            </div>
            <div className="p-6 space-y-3">
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">
                  {remedy.name}
                </h3>
                <p className="text-xs text-dark-500 italic">{remedy.scientific}</p>
              </div>
              <p className="text-sm text-dark-400 leading-relaxed line-clamp-2">
                {remedy.description}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                Read Benefits <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-dark-400">No remedies found matching your filters.</p>
        </div>
      )}
    </div>
  );
}

