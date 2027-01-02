import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const checks = { categoryId: digitsRegex, authorId: digitsRegex }

// Every blog answers a path behind `index.php?`, and only one that rewrites its URLs answers the
// bare path. A feed path under `/feeds/` names the page it belongs to.
const pages = urlRows([
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/index.php?/categories/{categoryId}-{name}',
    aliases: [
      '{scheme}://{host}{/base*}/feeds/categories/{categoryId}-{name}.rss',
      '{scheme}://{host}{/base*}/index.php?/feeds/categories/{categoryId}-{name}.rss',
      '{scheme}://{host}{/base*}/categories/{categoryId}-{name}{/tail*}',
      '{scheme}://{host}{/base*}/index.php?/categories/{categoryId}-{name}/{page}',
    ],
  },
  {
    key: 'author',
    main: '{scheme}://{host}{/base*}/index.php?/authors/{authorId}-{name}',
    aliases: [
      '{scheme}://{host}{/base*}/feeds/authors/{authorId}-{name}.rss',
      '{scheme}://{host}{/base*}/index.php?/feeds/authors/{authorId}-{name}.rss',
      '{scheme}://{host}{/base*}/authors/{authorId}-{name}{/tail*}',
      '{scheme}://{host}{/base*}/index.php?/authors/{authorId}-{name}/{page}',
    ],
  },
  // A blog with an older feed link names a category by the id alone.
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/rss.php?version={version}&category={categoryId}',
    aliases: ['{scheme}://{host}{/base*}/rss.php?category={categoryId}'],
  },
  { key: 'home', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const serendipity = definePageUrls(pages, {
  checks,
  lenient: { textCase: true },
})
