import type { Block } from 'payload'

export const ReviewLinks: Block = {
  slug: 'reviewLinks',
  fields: [
    {
      name: 'heading',
      type: 'text',
    },
    {
      name: 'reviews',
      type: 'relationship',
      relationTo: 'reviews',
      hasMany: true,
    },
  ],
}
