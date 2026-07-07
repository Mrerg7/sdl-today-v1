import { defineCollection, z } from 'astro:content';

const valueProps = defineCollection({
  type: 'data',
  schema: z.object({
    order: z.number(),
    label: z.string(),
    title: z.string(),
    description: z.string(),
  }),
});

const useCases = defineCollection({
  type: 'data',
  schema: z.object({
    order: z.number(),
    icon: z.string(),
    title: z.string(),
    description: z.string(),
    tagline: z.string(),
  }),
});

const marketStats = defineCollection({
  type: 'data',
  schema: z.object({
    order: z.number(),
    label: z.string(),
    title: z.string(),
    description: z.string(),
  }),
});

export const collections = { 'value-props': valueProps, 'use-cases': useCases, 'market-stats': marketStats };
