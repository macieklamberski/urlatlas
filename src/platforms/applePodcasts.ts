import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['podcasts.apple.com'] }

// A podcast id is digits.
const pageChecks = { id: digitsRegex }

// A directory: each podcast's feed is hosted elsewhere, and only its page names it.
const feeds = feedRows([])

// A podcast page is `/{locale}/podcast/{name}/id{id}`, with the locale and the name optional.
const pages = pageRows([
  {
    key: 'podcast',
    main: 'https://podcasts.apple.com/{locale}/podcast/{name}/id{id}{/tail*}',
    aliases: [
      'https://podcasts.apple.com/{locale}/podcast/id{id}{/tail*}',
      'https://podcasts.apple.com/podcast/{name}/id{id}{/tail*}',
      'https://podcasts.apple.com/podcast/id{id}{/tail*}',
    ],
  },
])

export const applePodcasts = {
  hosts,
  feeds: defineFeedUrls('apple-podcasts', feeds),
  pages: definePageUrls(pages, { checks: pageChecks }),
} satisfies Platform
