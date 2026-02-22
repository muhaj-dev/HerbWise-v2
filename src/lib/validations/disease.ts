import { z } from "zod";

export const diseaseSchema = z.object({
  name: z.string().min(2, "Disease name is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  detailed_description: z.string().optional(),
  symptoms: z.array(z.string()).min(1, "At least one symptom is required"),
  category: z.string().optional(),
  is_visible: z.boolean().default(true),
  is_featured: z.boolean().default(false),
  image_url: z.string().url().optional().or(z.literal("")),
  remedy_ids: z.array(z.string()).optional(),
});

export type DiseaseFormData = z.infer<typeof diseaseSchema>;
