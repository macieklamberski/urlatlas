import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex, dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['blog.aladin.co.kr'] }

// A username carries no dot: a dotted segment such as ScriptResource.axd is a file of the site.
const feedChecks = { username: dotlessRegex, categoryId: digitsRegex }
const pageChecks = feedChecks

const feeds = feedRows([
  {
    key: 'category',
    main: 'https://blog.aladin.co.kr/{username}/category/{categoryId}/rss',
  },
  { key: 'posts', main: 'https://blog.aladin.co.kr/{username}/rss' },
])

const pages = pageRows([
  { key: 'category', main: '{scheme}://{host}/{username}/category/{categoryId}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}/{username}{/tail*}' },
])

export const aladin = {
  hosts,
  feeds: defineFeedUrls('aladin', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, { hosts, checks: pageChecks }),
} satisfies Platform
