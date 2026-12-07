import { getPayload } from 'payload'
import config from '@/payload.config'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'articles',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  const article = docs[0]

  if (!article) {
    notFound()
  }

  return (
    <article>
      <h1>{article.title}</h1>
      <p>{article.subtitle}</p>

      {typeof article.author === 'object' && article.author && (
        <div className="byline">
          {typeof article.author.image === 'object' && article.author.image?.url && (
            <img src={article.author.image.url} alt="" />
          )}
          <p>Skrevet av {article.author.name}</p>
        </div>
      )}

      {article.publishedDate && (
        <p>{new Date(article.publishedDate).toLocaleDateString('nb-NO')}</p>
      )}

      {typeof article.image === 'object' && article.image?.url && (
        <img src={article.image.url} alt={article.image.alt ?? ''} />
      )}

      {article.content && <RichText data={article.content} />}
    </article>
  )
}
