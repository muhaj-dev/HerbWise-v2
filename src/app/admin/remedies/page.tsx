import Link from "next/link";
import { Plus, Eye, Pencil, Trash2, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SearchBar } from "@/components/ui/search-bar";

const remedies = [
  { id: "1", name: "Echinacea", scientific: "Echinacea purpurea", category: "Immunity", status: "Published", featured: true },
  { id: "2", name: "Ginger Root", scientific: "Zingiber officinale", category: "Digestive", status: "Published", featured: true },
  { id: "3", name: "Lavender", scientific: "Lavandula angustifolia", category: "Stress Relief", status: "Published", featured: true },
  { id: "4", name: "Turmeric", scientific: "Curcuma longa", category: "Anti-inflammatory", status: "Draft", featured: false },
  { id: "5", name: "Peppermint", scientific: "Mentha piperita", category: "Digestive", status: "Published", featured: false },
];

export default function AdminRemediesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Remedy Management</h1>
          <p className="text-dark-400 mt-1">Manage herbal remedies and their details</p>
        </div>
        <Link href="/admin/remedies/new">
          <Button>
            <Plus className="h-4 w-4" />
            Add Remedy
          </Button>
        </Link>
      </div>

      <SearchBar placeholder="Search remedies..." />

      <div className="rounded-xl border border-surface-border bg-surface overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-surface-border">
              <th className="px-6 py-4 text-left text-xs font-medium text-dark-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-dark-500 uppercase tracking-wider">Scientific</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-dark-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-dark-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-right text-xs font-medium text-dark-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-border">
            {remedies.map((remedy) => (
              <tr key={remedy.id} className="hover:bg-surface-light/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FlaskConical className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-white">{remedy.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-dark-400 italic">{remedy.scientific}</td>
                <td className="px-6 py-4">
                  <Badge>{remedy.category}</Badge>
                </td>
                <td className="px-6 py-4">
                  <Badge variant={remedy.status === "Published" ? "success" : "warning"}>
                    {remedy.status}
                  </Badge>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <Link href={`/admin/remedies/${remedy.id}`}>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                    <Link href={`/admin/remedies/${remedy.id}/edit`}>
                      <Button variant="ghost" size="sm">
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="h-3.5 w-3.5 text-red-400" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

