import type { CollectionConfig } from 'payload'

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'teaser',
      type: 'text',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'diceScore',
      type: 'number',
      min: 1,
      max: 6,
      required: true,
    },
    {
      name: 'filmTitle',
      type: 'text',
    },
    {
      name: 'director',
      type: 'text',
    },
    {
      name: 'runtime',
      type: 'number',
    },
    {
      name: 'releaseDate',
      type: 'date',
    },
    {
      name: 'ageRating',
      type: 'text',
    },
    {
      name: 'mainActors',
      type: 'text',
    },
    {
      name: 'content',
      type: 'richText',
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
    },
    {
      name: 'publishedDate',
      type: 'date',
      required: true,
    },
  ],
}
