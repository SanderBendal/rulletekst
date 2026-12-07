import Link from 'next/link'
import type { Review } from '@/payload-types'

type ReviewCardProps = {
  review: Review
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="card">
      {typeof review.image === 'object' && review.image?.url && (
        <img src={review.image.url} alt={review.image.alt ?? ''} />
      )}
      <h3>
        <Link href={`/reviews/${review.slug}`}>{review.title}</Link>
      </h3>
      {review.teaser && <p>{review.teaser}</p>}
    </article>
  )
}
