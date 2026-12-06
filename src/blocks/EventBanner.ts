import type { Block } from 'payload'

export const EventBanner: Block = {
  slug: 'eventBanner',
  fields: [
    {
      name: 'event',
      type: 'relationship',
      relationTo: 'events',
      required: true,
    },
    {
      name: 'text',
      type: 'textarea',
    },
  ],
}
