import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['lobste.rs'] }

// Tags are letters, digits, underscores and hyphens, joined by commas.
const tagsRegex = /^[\w,-]+$/
// A top period is a count and a unit, as 1d, 2w, 3m or 1y.
const periodRegex = /^\d+[dwmy]$/i

// A top page links its feed as /top/{period}.rss, which /top/{period}/rss redirects to. /top/rss
// and /top.rss redirect to the one-week feed, so their rows only claim.
const feeds = feedRows([
  { key: 'tag', main: 'https://lobste.rs/t/{tags}.rss' },
  { key: 'domain', main: 'https://lobste.rs/domains/{domain}.rss' },
  { key: 'user-stories', main: 'https://lobste.rs/~{username}/stories.rss' },
  // A reader's private feed, filtered by their settings, is claimed and never built.
  { key: 'private', main: 'https://lobste.rs/rss?token={token}' },
  { key: 'stories', main: 'https://lobste.rs/rss' },
  // A build of a period takes this copy of the period row, since the one-week row below builds
  // with no values and would win every build that names no variant.
  { key: 'top', main: 'https://lobste.rs/top/{period}.rss', isBuildOnly: true },
  // A top feed without a period redirects to the one-week feed. This row goes above the row of
  // any period, so it holds every one-week spelling, and a build picks it by its variant.
  {
    key: 'top',
    main: 'https://lobste.rs/top/1w.rss',
    variant: 'default-period',
    aliases: [
      'https://lobste.rs/top/1w/rss',
      'https://lobste.rs/top/rss',
      'https://lobste.rs/top.rss',
    ],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'top',
    main: 'https://lobste.rs/top/{period}.rss',
    aliases: ['https://lobste.rs/top/{period}/rss'],
  },
  { key: 'newest', main: 'https://lobste.rs/newest.rss' },
  { key: 'comments', main: 'https://lobste.rs/comments.rss' },
])

// A comma joins several tags, as /t/{tag1},{tag2}. A page the rows above refuse reads as the home
// page.
const pages = urlRows([
  { key: 'tag', main: '{scheme}://{host}/t/{tags}{/tail*}', checks: { tags: tagsRegex } },
  { key: 'domain', main: '{scheme}://{host}/domains/{domain}{/tail*}' },
  {
    key: 'user',
    main: '{scheme}://{host}/~{username}{/tail*}',
    checks: { username: wordOrHyphenRegex },
  },
  {
    key: 'top',
    main: '{scheme}://{host}/top',
    aliases: ['{scheme}://{host}/top/{period}'],
    checks: { period: periodRegex },
  },
  { key: 'newest', main: '{scheme}://{host}/newest' },
  { key: 'comments', main: '{scheme}://{host}/comments' },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

export const lobsters = definePlatform({
  hosts,
  feeds: defineFeedUrls('lobsters', feeds),
  pages: definePageUrls(pages, { hosts, lenient: { trailingSlash: true, textCase: true } }),
})
