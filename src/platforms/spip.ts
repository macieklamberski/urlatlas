import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A site of any domain is known only by its headers, so its feeds are built here but not claimed.
// The base holds the folder the site is installed under.
const feeds = feedRows([
  {
    key: 'article-comments',
    main: '{scheme}://{host}{/base*}/spip.php?page=comments-rss&id_article={id}',
  },
  { key: 'section', main: '{scheme}://{host}{/base*}/spip.php?page=backend&id_rubrique={id}' },
  { key: 'keyword', main: '{scheme}://{host}{/base*}/spip.php?page=backend&id_mot={id}' },
  { key: 'author', main: '{scheme}://{host}{/base*}/spip.php?page=backend&id_auteur={id}' },
  { key: 'articles', main: '{scheme}://{host}{/base*}/spip.php?page=backend' },
])

const pages = pageRows([])

export const spip = {
  feeds: defineFeedUrls('spip', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
