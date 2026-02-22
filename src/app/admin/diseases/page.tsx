import Link from "next/link";
import { Plus, Eye, Pencil, Trash2, Bug } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SearchBar } from "@/components/ui/search-bar";

const diseases = [
  { id: "1", name: "Gingivitis", category: "Oral Health", status: "Published", remedies: 4, featured: false },
  { id: "2", name: "Common Cold", category: "Respiratory", status: "Published", remedies: 5, featured: true },
  { id: "3", name: "Influenza", category: "Respiratory", status: "Published", remedies: 3, featured: false },
  { id: "4", name: "Insomnia", category: "Neurological", status: "Draft", remedies: 6, featured: false },
  { id: "5", name: "Eczema", category: "Skin", status: "Published", remedies: 4, featured: true },
];

export default function AdminDiseasesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Disease Management</h1>
          <p className="text-dark-400 mt-1">Manage diseases and their associated remedies</p>
        </div>
        <Link href="/admin/diseases/new">
          <Button>
            <Plus className="h-4 w-4" />
            Add Disease
          </Button>
        </Link>
      </div>

      <SearchBar placeholder="Search diseases..." />

      <div className="rounded-xl border border-surface-border bg-surface overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-surface-border">
              <th className="px-6 py-4 text-left text-xs font-medium text-dark-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-dark-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-dark-500 uppercase tracking-wider">Remedies</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-dark-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-dark-500 uppercase tracking-wider">Featured</th>
              <th className="px-6 py-4 text-right text-xs font-medium text-dark-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-border">
            {diseases.map((disease) => (
              <tr key={disease.id} className="hover:bg-surface-light/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-red-500/10 flex items-center justify-center">
                      <Bug className="h-4 w-4 text-red-400" />
                    </div>
                    <span className="text-sm font-medium text-white">{disease.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <Badge>{disease.category}</Badge>
                </td>
                <td className="px-6 py-4 text-sm text-dark-300">{disease.remedies} linked</td>
                <td className="px-6 py-4">
                  <Badge variant={disease.status === "Published" ? "success" : "warning"}>
                    {disease.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-sm text-dark-300">
                  {disease.featured ? "Yes" : "—"}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <Link href={`/admin/diseases/${disease.id}`}>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                    <Link href={`/admin/diseases/${disease.id}/edit`}>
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

