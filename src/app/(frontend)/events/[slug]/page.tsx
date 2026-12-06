import { getPayload } from 'payload'
import config from '@/payload.config'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import SignupForm from '@/components/SignupForm'

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'events',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  const event = docs[0]

  if (!event) {
    notFound()
  }

  return (
    <article>
      <h1>{event.title}</h1>

      {event.date && <p>{new Date(event.date).toLocaleDateString('nb-NO')}</p>}

      {event.ageLimit && <p>Aldersgrense: {event.ageLimit} år</p>}

      {typeof event.image === 'object' && event.image?.url && (
        <img src={event.image.url} alt={event.image.alt ?? ''} />
      )}

      {event.description && <RichText data={event.description} />}

      <SignupForm eventId={event.id} />
    </article>
  )
}
