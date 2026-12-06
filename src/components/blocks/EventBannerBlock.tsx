import Link from 'next/link'
import type { FrontPage } from '@/payload-types'

type EventBannerBlockType = Extract<
  NonNullable<FrontPage['layout']>[number],
  { blockType: 'eventBanner' }
>

export default function EventBannerBlock({ block }: { block: EventBannerBlockType }) {
  const event = block.event
  if (typeof event !== 'object' || !event) return null

  return (
    <section>
      {typeof event.image === 'object' && event.image?.url && (
        <img src={event.image.url} alt={event.image.alt ?? ''} />
      )}
      <h2>{event.title}</h2>
      {block.text && <p>{block.text}</p>}
      <Link href={`/events/${event.slug}`}>Les mer om filmkvelden</Link>
    </section>
  )
}
