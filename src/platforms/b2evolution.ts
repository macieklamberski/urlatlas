import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// An install runs on its own domain and is known only by its marker, so its feeds are built here
// but not claimed. A feed is the blog's feed link with another skin.
const feeds = feedRows([
  { key: 'posts', main: '{root}?{query}&tempskin=_rss2', format: 'rss' },
  { key: 'posts', main: '{root}?{query}&tempskin=_atom', format: 'atom' },
  {
    key: 'comments',
    main: '{root}?{query}&tempskin=_rss2&disp=comments',
    format: 'rss',
  },
  {
    key: 'comments',
    main: '{root}?{query}&tempskin=_atom&disp=comments',
    format: 'atom',
  },
])

const pages = pageRows([])

export const b2evolution = {
  feeds: defineFeedUrls('b2evolution', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
