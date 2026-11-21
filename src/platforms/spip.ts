import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A site of any domain is known only by its headers, so its feeds are built here but not claimed.
// The root holds the sub-path the site is installed under.
const feeds = feedRows([
  { key: 'article-comments', main: '{root}/spip.php?page=comments-rss&id_article={id}' },
  { key: 'section', main: '{root}/spip.php?page=backend&id_rubrique={id}' },
  { key: 'keyword', main: '{root}/spip.php?page=backend&id_mot={id}' },
  { key: 'author', main: '{root}/spip.php?page=backend&id_auteur={id}' },
  { key: 'articles', main: '{root}/spip.php?page=backend' },
])

const pages = pageRows([])

export const spip = {
  feeds: defineFeedUrls('spip', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
