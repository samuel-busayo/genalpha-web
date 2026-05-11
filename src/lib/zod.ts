// Re-export all Zod schemas for convenient imports
export { loginSchema, type LoginInput } from "@/schemas/auth.schema";
export { blogPostSchema, type BlogPostInput } from "@/schemas/blog.schema";
export {
  softwareAssetSchema,
  type SoftwareAssetInput,
} from "@/schemas/software.schema";
export { leadSchema, type LeadInput } from "@/schemas/lead.schema";
