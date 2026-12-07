import { getPayload } from 'payload'
import config from '@/payload.config'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import Dice from '@/components/Dice'

export default async function ReviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'reviews',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  const review = docs[0]

  if (!review) {
    notFound()
  }

  return (
    <article>
      <h1>{review.title}</h1>
      <p>{review.teaser}</p>

      {typeof review.author === 'object' && review.author && (
        <div className="byline">
          {typeof review.author.image === 'object' && review.author.image?.url && (
            <img src={review.author.image.url} alt="" />
          )}
          <p>Skrevet av {review.author.name}</p>
        </div>
      )}
      {review.publishedDate && <p>{new Date(review.publishedDate).toLocaleDateString('nb-NO')}</p>}

      <div className="review-top">
        {typeof review.image === 'object' && review.image?.url && (
          <img src={review.image.url} alt={review.image.alt ?? ''} />
        )}

        <aside className="fact-box">
          <h2>Fakta</h2>
          <dl>
            <dt>Terningkast</dt>
            <dd>
              <Dice value={review.diceScore} />
            </dd>

            <dt>Film</dt>
            <dd>{review.filmTitle}</dd>

            <dt>Regissør</dt>
            <dd>{review.director}</dd>

            <dt>Lengde</dt>
            <dd>{review.runtime} minutter</dd>

            <dt>Aldersgrense</dt>
            <dd>{review.ageRating}</dd>

            <dt>Hovedroller</dt>
            <dd>{review.mainActors}</dd>
          </dl>
        </aside>
      </div>

      {review.content && <RichText data={review.content} />}
    </article>
  )
}
