import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A blog runs on its own domain, so its feeds are built here but not claimed. Every blog
// answers a path behind `index.php?`, and only one that rewrites its URLs answers the bare path.
// The older RSS and Atom versions hold the same posts.
const feeds = feedRows([
  // The id picks the category and the author, but without a name after it the path serves the
  // posts of the whole blog.
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/index.php?/feeds/categories/{categoryId}-{name}.rss',
    aliases: ['{scheme}://{host}{/base*}/feeds/categories/{categoryId}-{name}.rss'],
    format: 'rss',
  },
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/rss.php?version=2.0&category={categoryId}',
    aliases: ['{scheme}://{host}{/base*}/rss.php?category={categoryId}'],
    format: 'rss',
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/index.php?/feeds/index.rss2',
    aliases: [
      '{scheme}://{host}{/base*}/feeds/index.rss2',
      '{scheme}://{host}{/base*}/feeds/index.rss1',
      '{scheme}://{host}{/base*}/feeds/index.rss',
      '{scheme}://{host}{/base*}/index.php?url=/feeds/index.rss2',
      '{scheme}://{host}{/base*}/rss.php?version=2.0',
    ],
    format: 'rss',
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/index.php?/feeds/atom10.xml',
    aliases: [
      '{scheme}://{host}{/base*}/index.php?/feeds/atom.xml',
      '{scheme}://{host}{/base*}/feeds/atom10.xml',
      '{scheme}://{host}{/base*}/feeds/atom.xml',
      '{scheme}://{host}{/base*}/feeds/index.atom',
      '{scheme}://{host}{/base*}/rss.php?version=atom1.0',
    ],
    format: 'atom',
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/index.php?/feeds/comments.rss2',
    aliases: [
      '{scheme}://{host}{/base*}/feeds/comments.rss2',
      '{scheme}://{host}{/base*}/rss.php?version=2.0&type=comments',
    ],
    format: 'rss',
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/index.php?/feeds/comments.atom',
    aliases: ['{scheme}://{host}{/base*}/feeds/comments.atom'],
    format: 'atom',
  },
  {
    key: 'trackbacks',
    main: '{scheme}://{host}{/base*}/index.php?/feeds/trackbacks.rss2',
    aliases: ['{scheme}://{host}{/base*}/feeds/trackbacks.rss2'],
    format: 'rss',
  },
  {
    key: 'author',
    main: '{scheme}://{host}{/base*}/index.php?/feeds/authors/{authorId}-{name}.rss',
    aliases: ['{scheme}://{host}{/base*}/feeds/authors/{authorId}-{name}.rss'],
    format: 'rss',
  },
])

export const serendipity = defineFeedUrls('serendipity', feeds, {
  checks: { categoryId: digitsRegex, authorId: digitsRegex },
  lenient: { trailingSlash: true },
})
