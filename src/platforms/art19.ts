import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { uuidRegex } from '../utils/urls.js'

export const hosts = { exact: ['art19.com', 'www.art19.com'] }

// Stored feeds also name a show by its uuid, and the one segment placeholder claims both spellings.
const feeds = feedRows([
  { key: 'show', main: 'https://rss.art19.com/{slug}' },
  // A listener's private feed, such as an ad-free one, under a token no page gives.
  { key: 'private', main: 'https://rss.art19.com/alternate_feeds/user/{slug}/{token}' },
])

// A show page also answers under the show's uuid, and rss.art19.com serves a feed only under the
// slug, which the page alone names.
const isPageSlug = (value: string): boolean => {
  return !uuidRegex.test(value)
}

const pages = urlRows([
  { key: 'show', main: 'https://art19.com/shows/{slug}{/tail*}', checks: { slug: isPageSlug } },
])

export const art19 = definePlatform({
  hosts,
  feeds: defineFeedUrls('art19', feeds, { lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { lenient: { textCase: true } }),
})
