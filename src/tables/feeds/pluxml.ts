import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A blog runs on its own domain, so its feeds are built here but not claimed. A blog that rewrites
// its URLs writes the query of `feed.php` as a path under `/feed/`, and serves both.
const feeds = feedRows([
  {
    key: 'article-comments',
    main: '{scheme}://{host}{/base*}/feed.php?rss/commentaires/article{articleId}',
    aliases: ['{scheme}://{host}{/base*}/feed/rss/commentaires/article{articleId}'],
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/feed.php?rss/commentaires',
    aliases: ['{scheme}://{host}{/base*}/feed/rss/commentaires'],
  },
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/feed.php?rss/categorie{categoryId}',
    aliases: ['{scheme}://{host}{/base*}/feed/rss/categorie{categoryId}'],
  },
  { key: 'tag', main: '{scheme}://{host}{/base*}/feed.php?rss/tag/{tag}' },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/feed.php?rss',
    aliases: ['{scheme}://{host}{/base*}/feed/rss'],
  },
])

export const pluxml = defineFeedUrls('pluxml', feeds, {
  checks: { articleId: digitsRegex, categoryId: digitsRegex },
  lenient: { trailingSlash: true },
})
