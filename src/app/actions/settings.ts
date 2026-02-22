"use server";

import { createClient } from "@/lib/supabase/server";
import { type SiteSettingsFormData, type AccountSettingsFormData } from "@/lib/validations/settings";
import { revalidatePath } from "next/cache";

export async function updateSiteSettings(data: SiteSettingsFormData) {
  const supabase = await createClient();

  const settings = [
    { key: "site_name", value: data.site_name },
    { key: "site_tagline", value: data.site_tagline || "" },
    { key: "contact_email", value: data.contact_email || "" },
    { key: "contact_phone", value: data.contact_phone || "" },
    { key: "contact_address", value: data.contact_address || "" },
    { key: "currency", value: data.currency },
    { key: "timezone", value: data.timezone },
  ];

  const { error } = await (supabase as any).from("site_settings").upsert(settings, { onConflict: "key" });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/settings");
  revalidatePath("/");
  return { success: true };
}

export async function updateAccountProfile(data: AccountSettingsFormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const { error } = await (supabase as any).from("profiles")
    .update({
      full_name: data.full_name,
      avatar_url: data.avatar_url,
    })
    .eq("id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/settings");
  return { success: true };
}

