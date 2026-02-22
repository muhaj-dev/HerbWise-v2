"use server";

import { createClient } from "@/lib/supabase/server";
import { type DiseaseFormData } from "@/lib/validations/disease";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createDisease(data: DiseaseFormData) {
  const supabase = await createClient();
  
  const slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const { data: disease, error } = await (supabase as any)
    .from("diseases")
    .insert({
      name: data.name,
      slug,
      description: data.description,
      detailed_description: data.detailed_description,
      category: data.category,
      is_visible: data.is_visible,
      is_featured: data.is_featured,
      image_url: data.image_url,
      symptoms: data.symptoms,
    })
    .select()
    .single();

  if (error) {
    return { error: error.message };
  }

  // Handle remedy links if provided
  if (data.remedy_ids && data.remedy_ids.length > 0) {
    const remedyLinks = data.remedy_ids.map(remedyId => ({
      disease_id: disease.id,
      remedy_id: remedyId
    }));
    await (supabase as any).from("disease_remedies").insert(remedyLinks);
  }

  revalidatePath("/admin/diseases");
  revalidatePath("/diseases");
  return { success: true, data: disease };
}

export async function updateDisease(id: string, data: DiseaseFormData) {
  const supabase = await createClient();

  const { error } = await (supabase as any).from("diseases")
    .update({
      name: data.name,
      description: data.description,
      detailed_description: data.detailed_description,
      category: data.category,
      is_visible: data.is_visible,
      is_featured: data.is_featured,
      image_url: data.image_url,
      symptoms: data.symptoms,
    })
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  // Sync remedy links
  if (data.remedy_ids) {
    await (supabase as any).from("disease_remedies").delete().eq("disease_id", id);
    if (data.remedy_ids.length > 0) {
      const remedyLinks = data.remedy_ids.map(remedyId => ({
        disease_id: id,
        remedy_id: remedyId
      }));
      await (supabase as any).from("disease_remedies").insert(remedyLinks);
    }
  }

  revalidatePath("/admin/diseases");
  revalidatePath(`/admin/diseases/${id}`);
  revalidatePath("/diseases");
  return { success: true };
}

export async function deleteDisease(id: string) {
  const supabase = await createClient();
  const { error } = await (supabase as any).from("diseases").delete().eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/diseases");
  revalidatePath("/diseases");
  return { success: true };
}

