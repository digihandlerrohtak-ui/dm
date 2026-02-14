import { z } from "zod";

export const directoryQuerySchema = z.object({
  q: z.string().optional(),
  location: z.string().optional(),
  industry: z.string().optional(),
  sort: z.enum(["updatedAt", "name"]).default("updatedAt"),
  order: z.enum(["asc", "desc"]).default("desc"),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(20),
});

export type DirectoryQuery = z.infer<typeof directoryQuerySchema>;
