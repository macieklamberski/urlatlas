import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/lobsters.js'

// Another site that runs Lobsters is known only by its page, so its feeds are built here but not
// claimed. A build that names no host is on lobste.rs.
//
// A top page links its feed as /top/{period}.rss, which /top/{period}/rss redirects to. /top/rss
// and /top.rss redirect to the one-week feed, so their rows only claim.
const feeds = feedRows([
  { key: 'tag', main: '{scheme}://{host}/t/{tags}.rss' },
  { key: 'category', main: '{scheme}://{host}/categories/{category}.rss' },
  { key: 'domain', main: '{scheme}://{host}/domains/{domain}.rss' },
  { key: 'origin', main: '{scheme}://{host}/origins/{origin}.rss' },
  { key: 'user-stories', main: '{scheme}://{host}/~{username}/stories.rss' },
  { key: 'stories', main: '{scheme}://{host}/rss' },
  // A build of a period takes this copy of the period row, since the one-week row below builds
  // with no values and would win every build that names no variant.
  { key: 'top', main: '{scheme}://{host}/top/{period}.rss', isBuildOnly: true },
  // A top feed without a period redirects to the one-week feed. This row goes above the row of
  // any period, so it holds every one-week spelling, and a build picks it by its variant.
  {
    key: 'top',
    main: '{scheme}://{host}/top/1w.rss',
    variant: 'default-period',
    aliases: [
      '{scheme}://{host}/top/1w/rss',
      '{scheme}://{host}/top/rss',
      '{scheme}://{host}/top.rss',
    ],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'top',
    main: '{scheme}://{host}/top/{period}.rss',
    aliases: ['{scheme}://{host}/top/{period}/rss'],
  },
  { key: 'newest', main: '{scheme}://{host}/newest.rss' },
  { key: 'comments', main: '{scheme}://{host}/comments.rss' },
])

export const lobsters = defineFeedUrls('lobsters', feeds, {
  hosts,
  defaults: { host: 'lobste.rs' },
})
