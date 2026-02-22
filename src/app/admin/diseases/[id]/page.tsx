import Link from "next/link";
import { ArrowLeft, Pencil, Trash2, Calendar, Hash, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// In production, this would be fetched from Supabase
const diseaseData = {
  id: "DIS-001",
  name: "Gingivitis",
  category: "Oral Health",
  description:
    "Gingivitis is a common and mild form of gum disease (periodontal disease) that causes irritation, redness and swelling (inflammation) of your gingiva, the part of your gum around the base of your teeth.",
  detailed_description:
    "It's important to take gingivitis seriously and treat it promptly. Gingivitis can lead to much more serious gum disease called periodontitis and tooth loss.\n\nThe most common cause of gingivitis is poor oral hygiene. Good oral health habits, such as brushing at least twice a day, flossing daily and getting regular dental checkups, can help prevent and reverse gingivitis.",
  symptoms: [
    "Swollen or puffy gums",
    "Dark red gums",
    "Gums that bleed easily when you brush or floss",
    "Bad breath",
    "Receding gums",
    "Tender gums",
  ],
  status: "Published",
  is_featured: false,
  created_at: "2024-01-15",
  updated_at: "2024-02-20",
  linkedRemedies: [
    { name: "Sage Mouthwash", category: "Oral Health" },
    { name: "Ginger Root", category: "Anti-inflammatory" },
    { name: "Aloe Vera Gel", category: "Soothing" },
    { name: "Tea Tree Oil", category: "Antimicrobial" },
  ],
};

type DiseaseDetailPageParams = Promise<{ id: string }>;

export default async function AdminDiseaseDetailPage({ params }: { params: DiseaseDetailPageParams }) {
  const { id } = await params;
  const disease = diseaseData;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/admin/diseases"
          className="inline-flex items-center gap-2 text-sm text-dark-400 hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Diseases
        </Link>
        <div className="flex gap-2">
          <Link href={`/admin/diseases/${id}/edit`}>
            <Button variant="outline" size="sm">
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </Button>
          </Link>
          <Button variant="danger" size="sm">
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div className="rounded-xl border border-surface-border bg-surface p-6">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant={disease.status === "Published" ? "success" : "warning"}>
                {disease.status}
              </Badge>
              <Badge>{disease.category}</Badge>
            </div>
            <h1 className="text-2xl font-bold text-white">{disease.name}</h1>
            <div className="flex items-center gap-4 mt-3 text-xs text-dark-500">
              <span className="flex items-center gap-1">
                <Hash className="h-3 w-3" />
                ID: {disease.id}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                Updated: {disease.updated_at}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-3">
            <h2 className="text-lg font-semibold text-white">Description</h2>
            <p className="text-sm text-dark-300 leading-relaxed">{disease.description}</p>
            {disease.detailed_description && disease.detailed_description.split("\n\n").map((p, i) => (
              <p key={i} className="text-sm text-dark-300 leading-relaxed">{p}</p>
            ))}
          </div>

          {/* Symptoms */}
          <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-3">
            <h2 className="text-lg font-semibold text-white">Symptoms</h2>
            <ul className="space-y-2">
              {disease.symptoms.map((symptom) => (
                <li key={symptom} className="flex items-center gap-2 text-sm text-dark-300">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {symptom}
                </li>
              ))}
            </ul>
          </div>

          {/* Linked Remedies */}
          <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">
                Linked Remedies ({disease.linkedRemedies.length})
              </h2>
              <Button variant="ghost" size="sm">
                <FlaskConical className="h-3.5 w-3.5" />
                Link Remedy
              </Button>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {disease.linkedRemedies.map((remedy) => (
                <div
                  key={remedy.name}
                  className="flex items-center justify-between rounded-lg border border-surface-border bg-surface-light p-4"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{remedy.name}</p>
                    <Badge className="mt-1">{remedy.category}</Badge>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="h-3.5 w-3.5 text-red-400" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Metadata */}
        <div className="space-y-6">
          <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white">Metadata</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-dark-500">Status</span>
                <Badge variant="success">{disease.status}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-500">Featured</span>
                <span className="text-dark-200">{disease.is_featured ? "Yes" : "No"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-500">Category</span>
                <span className="text-dark-200">{disease.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-500">Created</span>
                <span className="text-dark-200">{disease.created_at}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-500">Updated</span>
                <span className="text-dark-200">{disease.updated_at}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
