import { getPayload } from 'payload'
import config from '@/payload.config'
import Link from 'next/link'

export default async function ReviewsPage() {
  const payload = await getPayload({ config })

  const { docs: reviews } = await payload.find({
    collection: 'reviews',
    sort: '-publishedDate',
  })

  return (
    <>
      <h1>Reviews</h1>
      <ul className="card-grid">
        {reviews.map((review) => (
          <li key={review.id}>
            <h2>
              <Link href={`/reviews/${review.slug}`}>{review.title}</Link>
            </h2>
            <p>{review.teaser}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
