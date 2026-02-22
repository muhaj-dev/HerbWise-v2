import { z } from "zod";

export const remedySchema = z.object({
  name: z.string().min(2, "Remedy name is required"),
  scientific_name: z.string().optional(),
  description: z.string().min(10, "Description must be at least 10 characters"),
  preparation: z.string().optional(),
  usage_instructions: z.string().optional(),
  dosage: z.string().optional(),
  duration: z.string().optional(),
  safety_precautions: z.array(z.string()).optional(),
  ingredients: z.array(z.string()).optional(),
  category: z.string().optional(),
  image_url: z.string().url().optional().or(z.literal("")),
  is_visible: z.boolean().default(true),
  is_featured: z.boolean().default(false),
});

export type RemedyFormData = z.infer<typeof remedySchema>;
