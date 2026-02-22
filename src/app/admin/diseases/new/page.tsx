"use client";
// Client Component: needs form interactivity

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { diseaseSchema, type DiseaseFormData } from "@/lib/validations/disease";
import { toast } from "sonner";

import { createDisease } from "@/app/actions/diseases";
import { useRouter } from "next/navigation";

export default function AddDiseasePage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<DiseaseFormData>({
    resolver: zodResolver(diseaseSchema),
    defaultValues: {
      is_visible: true,
      is_featured: false,
      symptoms: [],
    },
  });

  const onSubmit = async (data: DiseaseFormData) => {
    try {
      const result = await createDisease(data);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      toast.success("Disease created successfully!");
      router.push("/admin/diseases");
    } catch {
      toast.error("An unexpected error occurred.");
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <Link
        href="/admin/diseases"
        className="inline-flex items-center gap-2 text-sm text-dark-400 hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Diseases
      </Link>

      <div>
        <h1 className="text-2xl font-bold text-white">Add New Disease</h1>
        <p className="text-dark-400 mt-1">Fill out the form to add a new disease entry.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic Information */}
        <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Basic Information</h2>
          <Input
            label="Disease Name"
            placeholder="e.g. Gingivitis"
            id="name"
            error={errors.name?.message as any}
            {...register("name")}
          />
          <Textarea
            label="Description"
            placeholder="Brief description of the disease..."
            id="description"
            error={errors.description?.message as any}
            {...register("description")}
          />
          <Input
            label="Category"
            placeholder="e.g. Oral Health"
            id="category"
            {...register("category")}
          />
        </div>

        {/* Detailed Description */}
        <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Detailed Description</h2>
          <Textarea
            label="Full Description"
            placeholder="Provide a comprehensive description..."
            id="detailed_description"
            className="min-h-[160px]"
            {...register("detailed_description")}
          />
        </div>

        {/* Visibility Settings */}
        <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Visibility</h2>
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-sm text-dark-300 cursor-pointer">
              <input
                type="checkbox"
                className="rounded border-surface-border bg-surface-light text-primary focus:ring-primary"
                {...register("is_visible")}
              />
              Published
            </label>
            <label className="flex items-center gap-2 text-sm text-dark-300 cursor-pointer">
              <input
                type="checkbox"
                className="rounded border-surface-border bg-surface-light text-primary focus:ring-primary"
                {...register("is_featured")}
              />
              Featured
            </label>
          </div>
        </div>

        <div className="flex gap-3">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Disease"}
          </Button>
          <Link href="/admin/diseases">
            <Button variant="outline" type="button">
              Cancel
            </Button>
          </Link>
        </div>
      </form>
    </div>
  );
}

