import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex, dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['blog.aladin.co.kr'] }

// A username carries no dot: a dotted segment such as ScriptResource.axd is a file of the site.
const checks = { username: dotlessRegex, categoryId: digitsRegex }

// Aladin answers a username in any case, as `/HBooks/rss` and `/hbooks/rss`, with the same entries.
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

export const aladinFeeds = defineFeedUrls('aladin', feeds, {
  lenient: { valueCase: ['username'] },
  checks,
})

export const aladinPages = definePageUrls(pages, { hosts, checks })

export const aladin = definePlatform({
  hosts,
  feeds: aladinFeeds,
  pages: aladinPages,
})
