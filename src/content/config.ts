import { defineCollection, z } from "astro:content";

const linkSchema: z.ZodType<any> = z.lazy(() =>
  z
    .object({
      name: z.string().optional(),
      relative_url: z.string().optional(),
      absolute_url: z.string().url().optional(),
      file: z.string().optional(),
      video: z.string().url().optional(),
      disabled: z.boolean().optional(),
      iframe: z.boolean().optional(),
      icon: z.string().optional(),
      live: z.boolean().optional(),
      name_inactive: z.string().optional(),
      pwa_hide: z.boolean().optional(),
      menu: z.array(linkSchema).optional()
    })
    .superRefine((value, ctx) => {
      const targetCount = [value.relative_url, value.absolute_url, value.file, value.video].filter(Boolean).length;
      if (targetCount > 1) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Only one link target may be set."
        });
      }
    })
);

const baseContentSchema = z.object({
  name: z.string(),
  hide: z.boolean().optional().default(false)
});

const talks = defineCollection({
  type: "content",
  schema: baseContentSchema.extend({
    speakers: z.array(z.string()).min(1),
    track: z.string().optional(),
    tags: z.array(z.string()).optional().default([]),
    links: z.array(linkSchema).optional().default([])
  })
});

const speakers = defineCollection({
  type: "content",
  schema: baseContentSchema.extend({
    first_name: z.string().default(""),
    last_name: z.string(),
    links: z.array(linkSchema).optional().default([])
  })
});

const rooms = defineCollection({
  type: "content",
  schema: baseContentSchema.extend({
    live: z
      .object({
        relative_url: z.string().optional(),
        absolute_url: z.string().url().optional()
      })
      .superRefine((value, ctx) => {
        const targetCount = [value.relative_url, value.absolute_url].filter(Boolean).length;
        if (targetCount > 1) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Only one live URL may be set."
          });
        }
      })
      .optional()
  })
});

export const collections = { talks, speakers, rooms };
