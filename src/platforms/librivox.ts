import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['librivox.org'] }

// An audiobook id is digits, so a file such as rss/robots.txt is not one.
const checks = { audiobookId: digitsRegex }

const feeds = feedRows([
  // The site's new releases. It needs no value from the page, so `resolve` builds it on every
  // LibriVox page. It goes before the audiobook row, whose placeholder its path also fills.
  { key: 'latest', main: 'https://librivox.org/rss/latest_releases' },
  { key: 'audiobook', main: 'https://librivox.org/rss/{audiobookId}' },
])

// An audiobook page is one segment, its slug. Every other page is the site's.
const pages = pageRows([
  { key: 'audiobook', main: 'https://librivox.org/{slug}' },
  { key: 'site', main: 'https://librivox.org{/tail*}' },
])

export const librivoxFeeds = defineFeedUrls('librivox', feeds, {
  checks,
  lenient: { trailingSlash: true },
})

export const librivoxPages = definePageUrls(pages, { checks, lenient: { trailingSlash: true } })

export const librivox = definePlatform({
  hosts,
  feeds: librivoxFeeds,
  pages: librivoxPages,
})
