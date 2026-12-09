import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: "Projects",
      body: false,
      titleField: "title",
      schema: z.object({
        title: z.string().min(1),
        client: z.string().optional(),
        description: fields.textarea().optional(),
        category: z.enum(["commercial", "feature", "series"]).default("commercial"),
        year: z.number().optional(),
        role: z.string().optional(),
        region: z.string().optional(),
        thumbnail: fields.image().optional(),
        featured: z.boolean().default(false),
        order: z.number().int().default(999),
        links: z.array(z.object({
          platform: z.enum(["youtube", "instagram", "vimeo", "facebook", "imdb", "other"]),
          url: fields.url(),
        })).default([]),
      }),
    }),
  },
})
