"use server";

import { createClient } from "@/lib/supabase/server";
import { type RemedyFormData } from "@/lib/validations/remedy";
import { revalidatePath } from "next/cache";

export async function createRemedy(data: RemedyFormData) {
  const supabase = await createClient();
  
  const slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const { data: remedy, error } = await (supabase as any).from("remedies")
    .insert({
      name: data.name,
      slug,
      scientific_name: data.scientific_name,
      description: data.description,
      preparation: data.preparation,
      usage_instructions: data.usage_instructions,
      dosage: data.dosage,
      duration: data.duration,
      safety_precautions: data.safety_precautions,
      ingredients: data.ingredients,
      category: data.category,
      image_url: data.image_url,
      is_visible: data.is_visible,
      is_featured: data.is_featured,
    })
    .select()
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/remedies");
  revalidatePath("/remedies");
  return { success: true, data: remedy };
}

export async function updateRemedy(id: string, data: RemedyFormData) {
  const supabase = await createClient();

  const { error } = await (supabase as any).from("remedies")
    .update({
      name: data.name,
      scientific_name: data.scientific_name,
      description: data.description,
      preparation: data.preparation,
      usage_instructions: data.usage_instructions,
      dosage: data.dosage,
      duration: data.duration,
      safety_precautions: data.safety_precautions,
      ingredients: data.ingredients,
      category: data.category,
      image_url: data.image_url,
      is_visible: data.is_visible,
      is_featured: data.is_featured,
    })
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/remedies");
  revalidatePath(`/admin/remedies/${id}`);
  revalidatePath("/remedies");
  return { success: true };
}

export async function deleteRemedy(id: string) {
  const supabase = await createClient();
  const { error } = await (supabase as any).from("remedies").delete().eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/remedies");
  revalidatePath("/remedies");
  return { success: true };
}

