"use client";
// Client Component: needs form interactivity

import Link from "next/link";
import { ArrowLeft, Upload } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { remedySchema, type RemedyFormData } from "@/lib/validations/remedy";
import { toast } from "sonner";

import { createRemedy } from "@/app/actions/remedies";
import { useRouter } from "next/navigation";

export default function AddRemedyPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<any>({
    resolver: zodResolver(remedySchema) as any,
    defaultValues: {
      name: "",
      description: "",
      is_visible: true,
      is_featured: false,
    },
  });

  const onSubmit = async (data: RemedyFormData) => {
    try {
      const result = await createRemedy(data);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      toast.success("Remedy created successfully!");
      router.push("/admin/remedies");
    } catch {
      toast.error("An unexpected error occurred.");
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <Link
        href="/admin/remedies"
        className="inline-flex items-center gap-2 text-sm text-dark-400 hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Remedies
      </Link>

      <div>
        <h1 className="text-2xl font-bold text-white">Add New Remedy</h1>
        <p className="text-dark-400 mt-1">Add a new herbal remedy to the database.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic Details */}
        <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Basic Details</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              label="Remedy Name"
              placeholder="e.g. Echinacea"
              id="name"
              error={errors.name?.message as any}
              {...register("name")}
            />
            <Input
              label="Scientific Name"
              placeholder="e.g. Echinacea purpurea"
              id="scientific_name"
              {...register("scientific_name")}
            />
          </div>
          <Input
            label="Category"
            placeholder="e.g. Immunity"
            id="category"
            {...register("category")}
          />
          <Textarea
            label="Description"
            placeholder="Brief description of the remedy..."
            id="description"
            error={errors.description?.message as any}
            {...register("description")}
          />
        </div>

        {/* Preparation */}
        <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Preparation Instructions</h2>
          <Textarea
            label="How to Prepare"
            placeholder="Step-by-step preparation instructions..."
            id="preparation"
            className="min-h-[120px]"
            {...register("preparation")}
          />
        </div>

        {/* Image Upload */}
        <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Image Upload</h2>
          <div className="border-2 border-dashed border-surface-border rounded-lg p-8 text-center">
            <Upload className="h-8 w-8 text-dark-500 mx-auto mb-3" />
            <p className="text-sm text-dark-400 mb-1">
              Drag & drop or click to upload
            </p>
            <p className="text-xs text-dark-500">PNG, JPG up to 5MB</p>
          </div>
          <Input
            label="Or enter image URL"
            placeholder="https://..."
            id="image_url"
            {...register("image_url")}
          />
        </div>

        {/* Usage & Dosage */}
        <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Usage & Dosage</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              label="Dosage"
              placeholder="e.g. 1 cup, 3 times daily"
              id="dosage"
              {...register("dosage")}
            />
            <Input
              label="Duration"
              placeholder="e.g. 1-2 weeks"
              id="duration"
              {...register("duration")}
            />
          </div>
          <Textarea
            label="Usage Instructions"
            placeholder="How to use the remedy..."
            id="usage_instructions"
            {...register("usage_instructions")}
          />
          <Textarea
            label="Safety Precautions"
            placeholder="e.g. Do not use during pregnancy..."
            id="safety_precautions"
            {...register("safety_precautions")}
          />
        </div>

        {/* Settings */}
        <div className="rounded-xl border border-surface-border bg-surface p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Settings</h2>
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
            {isSubmitting ? "Creating..." : "Create Remedy"}
          </Button>
          <Link href="/admin/remedies">
            <Button variant="outline" type="button">
              Cancel
            </Button>
          </Link>
        </div>
      </form>
    </div>
  );
}

