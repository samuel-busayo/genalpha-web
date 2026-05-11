import { z } from "zod";

export const softwareAssetSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters"),
  version: z
    .string()
    .regex(/^\d+\.\d+(\.\d+)?$/, "Version must follow semver format (e.g. 1.0.0)"),
  description: z
    .string()
    .max(500, "Description must not exceed 500 characters")
    .optional(),
  file_url: z
    .string()
    .min(1, "File URL is required")
    .url("Must be a valid URL"),
});

export type SoftwareAssetInput = z.infer<typeof softwareAssetSchema>;
