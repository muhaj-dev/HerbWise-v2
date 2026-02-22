import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  BookOpen,
  CookingPot,
  Pill,
  Heart,
  AlertTriangle,
  CheckCircle2,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// In production, this would be fetched from Supabase via TanStack Query
const remedyData = {
  echinacea: {
    name: "Echinacea Purpurea",
    commonName: "Purple Coneflower",
    category: "Immunity",
    description:
      "Echinacea purpurea is a flowering plant in the sunflower family that is native to North America. It is one of the most popular herbs worldwide, traditionally used by Indigenous peoples of the Great Plains for various ailments. Today, it is best known as an over-the-counter herbal remedy for the common cold or flu.\n\nThe plant contains a complex mix of active substances, some of which are thought to be antimicrobial, while others are believed to exert an effect on the human immune system. All parts of the plant, including the roots, leaves, and flowers, are used in herbal medicine preparations.",
    preparation: [
      {
        step: "Gather Ingredients",
        detail:
          "1 teaspoon of dried Echinacea root or leaves (or 2 teaspoons fresh), and 1 cup of boiling water.",
      },
      {
        step: "Steep",
        detail:
          "Pour boiling water over the herb. Cover and steep for 10-15 minutes to extract the beneficial compounds.",
      },
      {
        step: "Strain & Serve",
        detail:
          "Strain the tea into a cup. You may add honey or lemon to taste. Drink warm.",
      },
    ],
    dosage:
      "Drink 1 cup of tea, up to 3 times daily. For tinctures, follow the manufacturer's label, typically 2-3ml three times a day.",
    duration:
      "It is recommended to use Echinacea for short durations, typically 1-2 weeks at the onset of symptoms, rather than continuously.",
    conditions: [
      "Common Cold",
      "Influenza (Flu)",
      "Sore Throat",
      "Upper Respiratory Infection",
    ],
    safetyPrecautions: [
      "Consult a physician if you are pregnant or breastfeeding before use.",
      "May cause allergic reactions in people sensitive to ragweed, marigolds, or daisies.",
      "Do not use if you have an autoimmune disorder (e.g., lupus, rheumatoid arthritis).",
    ],
    relatedHerbs: [
      { name: "Elderberry", scientific: "Sambucus nigra", tag: "Immune Support" },
      { name: "Goldenseal", scientific: "Hydrastis canadensis", tag: "Antimicrobial" },
      { name: "Astragalus", scientific: "Astragalus membranaceus", tag: "Vitality" },
    ],
  },
};

type RemedyPageParams = Promise<{ id: string }>;

export default async function RemedyDetailPage({ params }: { params: RemedyPageParams }) {
  const { id } = await params;
  const remedy = remedyData[id as keyof typeof remedyData] ?? remedyData.echinacea;

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Back button */}
      <Link
        href="/remedies"
        className="inline-flex items-center gap-2 text-sm text-dark-400 hover:text-primary mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Remedies
      </Link>

      {/* Header */}
      <div className="mb-10">
        <Badge variant="success" className="mb-3">
          {remedy.category}
        </Badge>
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          {remedy.name}
        </h1>
        <p className="text-dark-400 mt-1">Common Name: {remedy.commonName}</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-surface-border mb-10 overflow-x-auto">
        {["Overview", "Research", "Interactions", "Reviews"].map((tab, i) => (
          <button
            key={tab}
            className={`pb-3 text-sm font-medium whitespace-nowrap transition-colors ${
              i === 0
                ? "text-primary border-b-2 border-primary"
                : "text-dark-400 hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-10">
          {/* Description */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold text-white">Description</h2>
            </div>
            <div className="text-sm text-dark-300 leading-relaxed space-y-4">
              {remedy.description.split("\n\n").map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>

          {/* How to Prepare */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <CookingPot className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold text-white">How to Prepare</h2>
            </div>
            <div className="space-y-4">
              {remedy.preparation.map((step, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-surface-border bg-surface-light p-5"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      {i + 1}
                    </span>
                    <h3 className="font-semibold text-white">{step.step}</h3>
                  </div>
                  <p className="text-sm text-dark-400 pl-10">{step.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Usage Instructions */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Pill className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold text-white">
                Usage Instructions
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-lg border border-surface-border bg-surface-light p-5">
                <h3 className="text-sm font-semibold text-white mb-2">Dosage</h3>
                <p className="text-sm text-dark-400">{remedy.dosage}</p>
              </div>
              <div className="rounded-lg border border-surface-border bg-surface-light p-5">
                <h3 className="text-sm font-semibold text-white mb-2">Duration</h3>
                <p className="text-sm text-dark-400">{remedy.duration}</p>
              </div>
            </div>
          </section>

          {/* Treats Conditions */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Heart className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold text-white">
                Treats Conditions
              </h2>
            </div>
            <div className="space-y-2">
              {remedy.conditions.map((c) => (
                <Link
                  key={c}
                  href={`/diseases`}
                  className="flex items-center justify-between rounded-lg border border-surface-border bg-surface-light p-4 hover:border-primary/30 transition-colors group"
                >
                  <span className="text-sm text-dark-200">{c}</span>
                  <ArrowRight className="h-4 w-4 text-dark-500 group-hover:text-primary" />
                </Link>
              ))}
            </div>
          </section>

          {/* Safety Precautions */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="h-5 w-5 text-yellow-400" />
              <h2 className="text-xl font-bold text-white">
                Safety Precautions
              </h2>
            </div>
            <div className="space-y-3">
              {remedy.safetyPrecautions.map((p, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-lg border border-surface-border bg-surface-light p-4"
                >
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <p className="text-sm text-dark-400">{p}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-dark-500 italic">
              Medical Disclaimer: This content is for informational purposes only
              and is not a substitute for professional medical advice.
            </p>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Related Herbs */}
          <div className="rounded-xl border border-surface-border bg-surface p-6">
            <h3 className="text-lg font-bold text-white mb-4">Related Herbs</h3>
            <div className="space-y-3">
              {remedy.relatedHerbs.map((herb) => (
                <Link
                  key={herb.name}
                  href={`/remedies/${herb.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="flex items-center gap-3 rounded-lg border border-surface-border bg-surface-light p-4 hover:border-primary/30 transition-colors group"
                >
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Shield className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white group-hover:text-primary">
                      {herb.name}
                    </p>
                    <p className="text-xs text-dark-500">{herb.scientific}</p>
                    <Badge variant="success" className="mt-1">
                      {herb.tag}
                    </Badge>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Community CTA */}
          <div className="rounded-xl border border-surface-border bg-gradient-to-br from-surface-light to-surface p-6 text-center space-y-4">
            <h3 className="font-bold text-white">Join the Community</h3>
            <p className="text-xs text-dark-400">
              Share your own herbal recipes and connect with other enthusiasts.
            </p>
            <Button variant="outline" className="w-full" size="sm">
              Join Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
