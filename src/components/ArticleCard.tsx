import Link from 'next/link'
import type { Article } from '@/payload-types'

type ArticleCardProps = {
  article: Article
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="card">
      {typeof article.image === 'object' && article.image?.url && (
        <img src={article.image.url} alt={article.image.alt ?? ''} />
      )}
      <h3>
        <Link href={`/articles/${article.slug}`}>{article.title}</Link>
      </h3>
    </article>
  )
}
