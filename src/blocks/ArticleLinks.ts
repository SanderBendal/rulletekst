import type { Block } from 'payload'

export const ArticleLinks: Block = {
  slug: 'articleLinks',
  fields: [
    {
      name: 'heading',
      type: 'text',
    },
    {
      name: 'articles',
      type: 'relationship',
      relationTo: 'articles',
      hasMany: true,
    },
  ],
}
