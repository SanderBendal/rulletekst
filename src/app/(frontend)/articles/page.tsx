import { getPayload } from 'payload'
import config from '@/payload.config'
import Link from 'next/link'

export default async function ArticlesPage() {
  const payload = await getPayload({ config })

  const { docs: articles } = await payload.find({
    collection: 'articles',
    sort: '-publishedDate',
  })

  return (
    <>
      <h1>Articles</h1>
      <ul className="card-grid">
        {articles.map((article) => (
          <li key={article.id}>
            <h2>
              <Link href={`/articles/${article.slug}`}>{article.title}</Link>
            </h2>
            <p>{article.subtitle}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
