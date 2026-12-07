import { getPayload } from 'payload'
import config from '@/payload.config'
import ReviewCard from '@/components/ReviewCard'

export default async function ReviewsPage() {
  const payload = await getPayload({ config })

  const { docs: reviews } = await payload.find({
    collection: 'reviews',
    sort: '-publishedDate',
  })

  return (
    <>
      <h1>Anmeldelser</h1>
      <ul className="card-grid">
        {reviews.map((review) => (
          <li key={review.id}>
            <ReviewCard review={review} />
          </li>
        ))}
      </ul>
    </>
  )
}
