import { getPayload } from 'payload'
import config from '@/payload.config'
import ArticleCard from '@/components/ArticleCard'

export default async function ArticlesPage() {
  const payload = await getPayload({ config })

  const { docs: articles } = await payload.find({
    collection: 'articles',
    sort: '-publishedDate',
  })

  return (
    <>
      <h1>Artikler</h1>
      <ul className="card-grid">
        {articles.map((article) => (
          <li key={article.id}>
            <ArticleCard article={article} />
          </li>
        ))}
      </ul>
    </>
  )
}
