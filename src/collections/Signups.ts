import type { CollectionConfig } from 'payload'
import { APIError } from 'payload'

export const Signups: CollectionConfig = {
  slug: 'signups',
  access: {
    create: () => true,
  },

  hooks: {
    beforeChange: [
      async ({ data, req, operation }) => {
        if (operation !== 'create') return data
        // Hindrer at en bruker kan melde seg på samme event flere ganger med samme e-post.

        const existing = await req.payload.find({
          collection: 'signups',
          where: {
            and: [{ email: { equals: data.email } }, { event: { equals: data.event } }],
          },
          limit: 1,
        })
        if (existing.totalDocs > 0) {
          throw new APIError('Du er allerede påmeldt for denne filmen.', 400, undefined, true)
        }
        return data
      },
    ],
  },

  admin: {
    useAsTitle: 'name',
  },

  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'age',
      type: 'number',
      required: true,
      min: 0,
    },
    {
      name: 'event',
      type: 'relationship',
      relationTo: 'events',
      required: true,
    },
  ],
}
