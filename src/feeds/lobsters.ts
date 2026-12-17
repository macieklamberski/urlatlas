import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// A top page links its feed as /top/{period}.rss, which /top/{period}/rss redirects to. /top/rss
// and /top.rss redirect to the one-week feed, so their rows only claim.
const feeds = feedRows([
  { key: 'tag', main: '{scheme}://lobste.rs/t/{tags}.rss' },
  { key: 'domain', main: '{scheme}://lobste.rs/domains/{domain}.rss' },
  { key: 'user-stories', main: '{scheme}://lobste.rs/~{username}/stories.rss' },
  // A reader's private feed, filtered by their settings, is claimed and never built.
  { key: 'private', main: '{scheme}://lobste.rs/rss?token={token}' },
  { key: 'stories', main: '{scheme}://lobste.rs/rss' },
  // A build of a period takes this copy of the period row, since the one-week row below builds
  // with no values and would win every build that names no variant.
  { key: 'top', main: '{scheme}://lobste.rs/top/{period}.rss', isBuildOnly: true },
  // A top feed without a period redirects to the one-week feed. This row goes above the row of
  // any period, so it holds every one-week spelling, and a build picks it by its variant.
  {
    key: 'top',
    main: '{scheme}://lobste.rs/top/1w.rss',
    variant: 'default-period',
    aliases: [
      '{scheme}://lobste.rs/top/1w/rss',
      '{scheme}://lobste.rs/top/rss',
      '{scheme}://lobste.rs/top.rss',
    ],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'top',
    main: '{scheme}://lobste.rs/top/{period}.rss',
    aliases: ['{scheme}://lobste.rs/top/{period}/rss'],
  },
  { key: 'newest', main: '{scheme}://lobste.rs/newest.rss' },
  { key: 'comments', main: '{scheme}://lobste.rs/comments.rss' },
])

export const lobsters = defineFeedUrls('lobsters', feeds)
