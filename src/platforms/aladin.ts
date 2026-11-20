import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex, dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['blog.aladin.co.kr'] }

// A category id is digits.
// A username carries no dot: a dotted segment such as ScriptResource.axd is a file of the site.
const checks = { username: dotlessRegex, categoryId: digitsRegex }

const feeds = [
  {
    key: 'category',
    main: 'https://blog.aladin.co.kr/{username}/category/{categoryId}/rss',
  },
  { key: 'posts', main: 'https://blog.aladin.co.kr/{username}/rss' },
] as const

const pages = [] as const

export const aladin = {
  hosts,
  feeds: defineFeedUrls('aladin', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
