import type { GlobalConfig } from 'payload'
import { EventBanner } from '../blocks/EventBanner'
import { ReviewLinks } from '../blocks/ReviewLinks'
import { ArticleLinks } from '../blocks/ArticleLinks'

export const FrontPage: GlobalConfig = {
  slug: 'front-page',
  fields: [
    {
      name: 'layout',
      type: 'blocks',
      blocks: [EventBanner, ReviewLinks, ArticleLinks],
    },
  ],
}
