import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const collections = {
  blog: defineCollection({
    loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      publishDate: z.coerce.date(),
      category: z.string(),
      tags: z.array(z.string()),
      img: z.string().nullish(),
      img_alt: z.string().nullish(),
    }),
  }),
  work: defineCollection({
    loader: glob({ base: "./src/content/work", pattern: "**/*.{md,mdx}" }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      startDate: z.coerce.date(),
      // Optional end date for projects - if not provided, project is considered ongoing
      endDate: z.coerce.date().optional(),
      tags: z.array(z.string()),
      img: z.string(),
      img_alt: z.string().optional(),
    }),
  }),
};
