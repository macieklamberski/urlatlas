import { hosts } from '../pages/jimdo.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// Jimdo serves its own domain over https and redirects http there. A site on its own domain is
// known only by its header, so its feeds are built here but not claimed. A post's tag links the
// blog narrowed to that tag, `/?tag={tag}`.
const feeds = feedRows([
  {
    key: 'blog',
    main: '{scheme}://{site}.jimdofree.com/rss/blog',
    aliases: ['{scheme}://{site}.jimdofree.com/rss/blog'],
  },
  {
    key: 'blog-tag',
    main: '{scheme}://{site}.jimdofree.com/rss/blog/{tag}',
    aliases: ['{scheme}://{site}.jimdofree.com/rss/blog/{tag}'],
  },
  { key: 'blog', main: '{scheme}://{host}/rss/blog', isBuildOnly: true },
  { key: 'blog-tag', main: '{scheme}://{host}/rss/blog/{tag}', isBuildOnly: true },
])

export const jimdo = defineFeedUrls('jimdo', feeds, { hosts })
