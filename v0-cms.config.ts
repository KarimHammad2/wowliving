import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    apartments: defineCollection({
      label: 'Apartments',
      titleField: 'title',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        city: z.string().min(1),
        price: z.string().min(1),
        rooms: z.number().positive(),
        area: z.number().positive(),
        address: z.string().min(1),
        image: fields.image(),
        published: z.boolean().default(true),
      }),
    }),
  },
})
