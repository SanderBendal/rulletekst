import { getPayload } from 'payload'
import config from '@/payload.config'
import EventBannerBlock from '@/components/blocks/EventBannerBlock'
import ReviewLinksBlock from '@/components/blocks/ReviewLinksBlock'
import ArticleLinksBlock from '@/components/blocks/ArticleLinksBlock'

export default async function HomePage() {
  const payload = await getPayload({ config })
  const frontPage = await payload.findGlobal({ slug: 'front-page' })

  return (
    <>
      {frontPage.layout?.map((block) => {
        switch (block.blockType) {
          case 'eventBanner':
            return <EventBannerBlock key={block.id} block={block} />
          case 'reviewLinks':
            return <ReviewLinksBlock key={block.id} block={block} />
          case 'articleLinks':
            return <ArticleLinksBlock key={block.id} block={block} />
          default:
            return null
        }
      })}
    </>
  )
}
