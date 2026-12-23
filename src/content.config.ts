import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const fields = z.object({
  title: z.string(),
  date: z.coerce.date(),
  draft: z.boolean(),
  margin: z.string().optional(),
  related: z
    .array(z.object({ title: z.string(), url: z.string() }))
    .max(3)
    .default([]),
});
export const collections = {
  essays: defineCollection({
    loader: glob({ base: "src/content/essays", pattern: "*.md" }),
    schema: fields.extend({ summary: z.string() }),
  }),
  poems: defineCollection({
    loader: glob({ base: "src/content/poems", pattern: "*.md" }),
    schema: fields,
  }),
};
