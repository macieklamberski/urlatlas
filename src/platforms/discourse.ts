import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { digitsRegex, wordRegex } from '../utils/urls.js'

const hosts = { tenant: ['discourse.group', 'trydiscourse.com'] }

// The periods a top list serves. Any other word builds a feed that answers 400.
const periods = ['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'all'] as const

const feedChecks = { topicId: digitsRegex }

// A top list page names its period as a word, read in any letter case.
const pageChecks = { topicId: digitsRegex, period: wordRegex }

// The feeds of a forum from its root, which a platform subdomain serves from and an install on its
// own domain can put under a sub-path its markup names.
const feeds = feedRows([
  { key: 'topic', main: '{scheme}://{host}{/base*}/t/{slug}/{topicId}.rss' },
  { key: 'activity', main: '{scheme}://{host}{/base*}/u/{username}/activity.rss' },
  { key: 'category', main: '{scheme}://{host}{/base*}/c{/category*}.rss' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{slug}/{id}.rss' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{slug}.rss' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'top', main: '{scheme}://{host}{/base*}/top.rss?period={period}' },
  { key: 'top', main: '{scheme}://{host}{/base*}/top.rss' },
  { key: 'latest', main: '{scheme}://{host}{/base*}/latest.rss' },
  { key: 'posts', main: '{scheme}://{host}{/base*}/posts.rss' },
])

// A page reads from the forum's root, which a platform subdomain serves from and an install on its
// own domain names in its setup markup as the base. A topic and a tag also answer with a format
// suffix, as `.json`. A category takes a `/none` or `/all` subcategory tail and an `/l/{filter}`
// list tail, and a tag the list tail, which its feed leaves out. A top list takes its period in the
// path or the query, and any page the rows above do not name reads as the latest topics.
const pages = urlRows([
  { key: 'topic', main: '{scheme}://{host}{/base*}/t/{slug}/{topicId}.{format}{/tail*}' },
  { key: 'topic', main: '{scheme}://{host}{/base*}/t/{slug}/{topicId}{/tail*}' },
  { key: 'user', main: '{scheme}://{host}{/base*}/u/{username}{/tail*}' },
  { key: 'category', main: '{scheme}://{host}{/base*}/c{/category*}/none/l/{filter}' },
  { key: 'category', main: '{scheme}://{host}{/base*}/c{/category*}/all/l/{filter}' },
  { key: 'category', main: '{scheme}://{host}{/base*}/c{/category*}/l/{filter}' },
  { key: 'category', main: '{scheme}://{host}{/base*}/c{/category*}/none' },
  { key: 'category', main: '{scheme}://{host}{/base*}/c{/category*}/all' },
  { key: 'category', main: '{scheme}://{host}{/base*}/c{/category*}' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{slug}/{id}/l/{filter}' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{slug}/l/{filter}' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{slug}/{id}.{format}' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{slug}/{id}' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{slug}.{format}' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{slug}' },
  { key: 'top', main: '{scheme}://{host}{/base*}/top/{period}' },
  { key: 'top', main: '{scheme}://{host}{/base*}/top{?period}' },
  { key: 'top', main: '{scheme}://{host}{/base*}/top' },
  { key: 'latest', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const discourse = definePlatform({
  hosts,
  feeds: defineFeedUrls('discourse', feeds, { hosts, checks: feedChecks }),
  pages: definePageUrls(pages, {
    hosts,
    checks: pageChecks,
    lenient: { valueCase: ['period'], trailingSlash: true, textCase: true },
  }),
  values: { period: periods },
})
