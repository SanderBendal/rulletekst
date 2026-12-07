import type { FrontPage } from '@/payload-types'
import ReviewCard from '@/components/ReviewCard'

type ReviewLinksBlockType = Extract<
  NonNullable<FrontPage['layout']>[number],
  { blockType: 'reviewLinks' }
>

export default function ReviewLinksBlock({ block }: { block: ReviewLinksBlockType }) {
  return (
    <section>
      {block.heading && <h2>{block.heading}</h2>}
      <ul className="card-grid">
        {block.reviews?.map((review) =>
          typeof review === 'object' && review ? (
            <li key={review.id}>
              <ReviewCard review={review} />
            </li>
          ) : null,
        )}
      </ul>
    </section>
  )
}
