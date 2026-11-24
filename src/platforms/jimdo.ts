import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['jimdofree.com'] }

// Jimdo serves its own domain over https and redirects http there. A site on its own domain is
// known only by its header, so its feeds are built here but not claimed. A post's tag links the
// blog narrowed to that tag, `/?tag={tag}`.
const feeds = feedRows([
  {
    key: 'blog',
    main: 'https://{site}.jimdofree.com/rss/blog',
    aliases: ['{scheme}://{site}.jimdofree.com/rss/blog'],
  },
  {
    key: 'blog-tag',
    main: 'https://{site}.jimdofree.com/rss/blog/{tag}',
    aliases: ['{scheme}://{site}.jimdofree.com/rss/blog/{tag}'],
  },
  { key: 'blog', main: '{scheme}://{host}/rss/blog', isBuildOnly: true },
  { key: 'blog-tag', main: '{scheme}://{host}/rss/blog/{tag}', isBuildOnly: true },
])

// Any page of a site narrowed by `?tag=` lists that tag's posts.
const pages = pageRows([{ key: 'tag', main: '{scheme}://{host}{/tail*}?tag={tag}' }])

export const jimdo = {
  hosts,
  feeds: defineFeedUrls('jimdo', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
