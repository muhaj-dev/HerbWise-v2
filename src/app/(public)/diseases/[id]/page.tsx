import Link from "next/link";
import { ArrowLeft, Bug, FlaskConical, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

// Mock data - in production this would fetch from Supabase
const diseaseData = {
  id: "1",
  name: "Gingivitis",
  category: "Oral Health",
  description: "Gingivitis is a common and mild form of gum disease (periodontal disease) that causes irritation, redness and swelling (inflammation) of your gingiva, the part of your gum around the base of your teeth.",
  detailed_description: "It's important to take gingivitis seriously and treat it promptly. Gingivitis can lead to much more serious gum disease called periodontitis and tooth loss. The most common cause of gingivitis is poor oral hygiene. Good oral health habits, such as brushing at least twice a day, flossing daily and getting regular dental checkups, can help prevent and reverse gingivitis.",
  symptoms: [
    "Swollen or puffy gums",
    "Dark red gums",
    "Gums that bleed easily when you brush or floss",
    "Bad breath",
    "Receding gums",
    "Tender gums"
  ],
  remedies: [
    { id: "s1", name: "Sage Mouthwash", scientific: "Salvia officinalis", description: "Natural antimicrobial rinse that reduces plaque and inflammation." },
    { id: "g1", name: "Ginger Root", scientific: "Zingiber officinale", description: "Powerful anti-inflammatory that helps soothe swollen gums." },
    { id: "a1", name: "Aloe Vera Gel", scientific: "Aloe barbadensis", description: "Soothes irritated tissues and promotes healing of the gingiva." }
  ],
  prevention: [
    "Brush twice daily with fluoride toothpaste",
    "Floss every single day",
    "Use a natural antimicrobial mouthwash",
    "Quit smoking or using tobacco",
    "Visit your dentist every 6 months"
  ]
};

type Params = Promise<{ id: string }>;

export default async function DiseaseDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const disease = diseaseData; // Replace with fetch(id)

  return (
    <div className="container py-12 px-4 max-w-6xl mx-auto space-y-12">
      <Link
        href="/diseases"
        className="inline-flex items-center gap-2 text-dark-400 hover:text-primary transition-colors mb-4"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Diseases
      </Link>

      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-surface border border-surface-border p-8 md:p-12">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <Bug className="h-48 w-48 text-primary" />
        </div>

        <div className="relative z-10 max-w-3xl">
          <Badge className="mb-4">{disease.category}</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Understanding <span className="gradient-text">{disease.name}</span>
          </h1>
          <p className="text-xl text-dark-300 leading-relaxed mb-8">
            {disease.description}
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-surface-light rounded-full border border-surface-border">
              <FlaskConical className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-white">{disease.remedies.length} Natural Remedies</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-surface-light rounded-full border border-surface-border">
              <AlertTriangle className="h-4 w-4 text-yellow-400" />
              <span className="text-sm font-medium text-white">{disease.symptoms.length} Key Symptoms</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          {/* Detailed Info */}
          <section className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Full Overview</h2>
            <div className="prose prose-invert max-w-none text-dark-300 text-lg leading-relaxed">
              <p>{disease.detailed_description}</p>
            </div>
          </section>

          {/* Natural Remedies */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-white">Recommended Remedies</h2>
              <Link href="/remedies">
                <Button variant="ghost" className="text-primary hover:text-primary-light">
                  Explore All Remedies
                </Button>
              </Link>
            </div>
            <div className="grid gap-6">
              {disease.remedies.map((remedy) => (
                <Link key={remedy.id} href={`/remedies/${remedy.id}`}>
                  <Card className="hover-lift p-6 flex flex-col md:flex-row gap-6">
                    <div className="h-16 w-16 md:h-24 md:w-24 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <FlaskConical className="h-8 w-8 md:h-12 md:w-12 text-primary" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold text-white">{remedy.name}</h3>
                        <span className="text-sm text-dark-500 italic">({remedy.scientific})</span>
                      </div>
                      <p className="text-dark-400">{remedy.description}</p>
                      <div className="pt-2">
                        <span className="text-sm font-medium text-primary flex items-center gap-1">
                          View Details <ArrowLeft className="h-3 w-3 rotate-180" />
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Symptoms Card */}
          <Card className="p-6 bg-surface-light/30">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-400" />
              Symptoms to Watch
            </h3>
            <ul className="space-y-4">
              {disease.symptoms.map((symptom) => (
                <li key={symptom} className="flex gap-3 text-dark-200">
                  <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-red-400 shrink-0" />
                  <span>{symptom}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Prevention Card */}
          <Card className="p-6 border-primary/20 bg-primary/5">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              Prevention Guide
            </h3>
            <ul className="space-y-4">
              {disease.prevention.map((step) => (
                <li key={step} className="flex gap-3 text-dark-200">
                  <CheckCircle2 className="h-4 w-4 text-primary/60 mt-1 shrink-0" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* CTA Card */}
          <Card className="p-8 bg-gradient-to-br from-primary/20 to-transparent border border-primary/30 text-center space-y-6">
            <h3 className="text-2xl font-bold text-white">Join Our Community</h3>
            <p className="text-dark-300">
              Get personalized remedy suggestions and connect with others on their wellness journey.
            </p>
            <Button className="w-full shadow-lg shadow-primary/20">Sign Up Now</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
