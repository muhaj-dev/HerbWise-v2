import Link from "next/link";
import {
  Search,
  Info,
  ArrowRight,
  Wind,
  SmilePlus,
  Shield,
  Sparkles,
  Brain,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = [
  { name: "Respiratory", icon: Wind, color: "text-blue-400 bg-blue-500/10" },
  { name: "Digestive", icon: SmilePlus, color: "text-yellow-400 bg-yellow-500/10" },
  { name: "Immunity", icon: Shield, color: "text-primary bg-primary/10" },
  { name: "Skin Care", icon: Sparkles, color: "text-pink-400 bg-pink-500/10" },
  { name: "Stress Relief", icon: Brain, color: "text-purple-400 bg-purple-500/10" },
];

const latestRemedies = [
  {
    name: "Echinacea",
    scientific: "Echinacea purpurea",
    description:
      "Often used to boost the immune system and fight the common cold. Rich in antioxidants and alkamides.",
    slug: "echinacea",
    category: "Immunity",
  },
  {
    name: "Ginger Root",
    scientific: "Zingiber officinale",
    description:
      "A powerful root that soothes digestion, reduces nausea, and fights inflammation throughout the body.",
    slug: "ginger-root",
    category: "Digestive",
  },
  {
    name: "Lavender",
    scientific: "Lavandula angustifolia",
    description:
      "Known for its calming fragrance, lavender helps reduce stress, anxiety, and promotes better sleep quality.",
    slug: "lavender",
    category: "Stress Relief",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/4 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-10 right-1/4 h-48 w-48 rounded-full bg-primary/3 blur-2xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="text-center space-y-8 max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Nature&apos;s Wisdom for{" "}
              <span className="gradient-text">Your Wellbeing</span>
            </h1>
            <p className="text-lg md:text-xl text-dark-300 max-w-2xl mx-auto">
              Discover thousands of natural remedies, holistic cures, and botanical
              secrets for a healthier, balanced life.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-dark-500" />
              <input
                type="text"
                placeholder="Search diseases, remedies, herbs..."
                className="w-full rounded-xl border border-surface-border bg-surface-light/80 backdrop-blur-sm pl-12 pr-32 py-4 text-white placeholder:text-dark-500 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
              />
              <Button className="absolute right-2 top-1/2 -translate-y-1/2" size="sm">
                Search
              </Button>
            </div>

            {/* Disclaimer */}
            <div className="inline-flex items-center gap-2 rounded-full bg-surface-light/60 border border-surface-border px-4 py-2 text-xs text-dark-400">
              <Info className="h-3.5 w-3.5 text-primary" />
              Results are for informational purposes only. Consult a professional.
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Popular Categories
          </h2>
          <Link
            href="/remedies"
            className="text-sm text-primary hover:text-primary-300 font-medium inline-flex items-center gap-1"
          >
            View all categories <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={`/remedies?category=${cat.name.toLowerCase()}`}
              className="group rounded-xl border border-surface-border bg-surface p-6 text-center hover-lift"
            >
              <div
                className={`mx-auto mb-3 w-12 h-12 rounded-xl ${cat.color} flex items-center justify-center group-hover:scale-110 transition-transform`}
              >
                <cat.icon className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-semibold text-white">{cat.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Herbal Remedies */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Latest Herbal Remedies
          </h2>
          <p className="mt-2 text-dark-400">
            Explore recently added botanicals and their healing properties backed
            by traditional wisdom.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {latestRemedies.map((remedy) => (
            <article
              key={remedy.slug}
              className="group rounded-xl border border-surface-border bg-surface overflow-hidden hover-lift"
            >
              {/* Image placeholder with gradient */}
              <div className="h-48 bg-gradient-to-br from-primary/20 via-surface-lighter to-surface-light relative">
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <Shield className="h-16 w-16 text-primary" />
                </div>
                <div className="absolute top-3 left-3">
                  <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-medium text-primary">
                    {remedy.category}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">
                    {remedy.name}
                  </h3>
                  <p className="text-xs text-dark-500 italic">
                    {remedy.scientific}
                  </p>
                </div>
                <p className="text-sm text-dark-400 leading-relaxed line-clamp-3">
                  {remedy.description}
                </p>
                <Link
                  href={`/remedies/${remedy.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-300"
                >
                  Read Benefits <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-2xl border border-surface-border bg-gradient-to-br from-surface-light to-surface p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-primary/5 blur-2xl" />
          <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-primary/3 blur-xl" />

          <div className="relative space-y-6 max-w-xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Get Natural Health Tips Weekly
            </h2>
            <p className="text-dark-400">
              Join our community of 50,000+ subscribers and receive seasonal remedy
              guides, herb spotlights, and wellness advice directly to your inbox.
            </p>

            <div className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-lg border border-surface-border bg-surface-lighter px-4 py-3 text-sm text-white placeholder:text-dark-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50"
              />
              <Button>Subscribe</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

