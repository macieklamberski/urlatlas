import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex, dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['blog.aladin.co.kr'] }

// A category id is digits.
// A username carries no dot: a dotted segment such as ScriptResource.axd is a file of the site.
const checks = { username: dotlessRegex, categoryId: digitsRegex }

const feeds = feedRows([
  {
    key: 'category',
    main: 'https://blog.aladin.co.kr/{username}/category/{categoryId}/rss',
  },
  { key: 'posts', main: 'https://blog.aladin.co.kr/{username}/rss' },
])

// A blog is read on the host as listed, never with `www` in front of it.
const isListedHost = (value: string): boolean => {
  return hosts.exact.includes(value)
}

const pages = pageRows([
  {
    key: 'category',
    main: '{scheme}://{host}/{username}/category/{categoryId}/{*}',
    checks: { host: isListedHost },
  },
  { key: 'blog', main: '{scheme}://{host}/{username}/{*}', checks: { host: isListedHost } },
])

export const aladin = {
  hosts,
  feeds: defineFeedUrls('aladin', feeds, { checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
