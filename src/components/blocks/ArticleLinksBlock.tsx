import type { FrontPage } from '@/payload-types'
import ArticleCard from '@/components/ArticleCard'

type ArticleLinksBlockType = Extract<
  NonNullable<FrontPage['layout']>[number],
  { blockType: 'articleLinks' }
>

export default function ArticleLinksBlock({ block }: { block: ArticleLinksBlockType }) {
  return (
    <section>
      {block.heading && <h2>{block.heading}</h2>}
      <ul className="card-grid">
        {block.articles?.map((article) =>
          typeof article === 'object' && article ? (
            <li key={article.id}>
              <ArticleCard article={article} />
            </li>
          ) : null,
        )}
      </ul>
    </section>
  )
}
