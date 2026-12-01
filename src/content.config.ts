import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

// Entradas del blog en Markdown. Mismo front matter que usaba la versión Flask (title, slug, date,
// summary, image, tags, status); solo se publican las que tienen status: published.
const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog', generateId: ({ data, entry }) => String(data.slug ?? entry.replace(/\.md$/, '')) }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    date: z.coerce.date(),
    summary: z.string().default(''),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    tags: z.union([z.string(), z.array(z.string())]).optional().transform((t) =>
      t === undefined ? [] : (Array.isArray(t) ? t : t.split(',')).map((s) => s.trim()).filter(Boolean)),
    status: z.string().default('published'),
  }),
})

export const collections = { blog }
