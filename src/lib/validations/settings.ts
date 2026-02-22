import { z } from "zod";

export const siteSettingsSchema = z.object({
  site_name: z.string().min(1, "Site name is required"),
  site_tagline: z.string().optional(),
  contact_email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  contact_phone: z.string().optional(),
  contact_address: z.string().optional(),
  currency: z.string().default("USD"),
  timezone: z.string().default("UTC"),
});

export const accountSettingsSchema = z.object({
  full_name: z.string().min(2, "Name is required"),
  email: z.string().email("Please enter a valid email"),
  avatar_url: z.string().url().optional().or(z.literal("")),
});

export type SiteSettingsFormData = z.infer<typeof siteSettingsSchema>;
export type AccountSettingsFormData = z.infer<typeof accountSettingsSchema>;
