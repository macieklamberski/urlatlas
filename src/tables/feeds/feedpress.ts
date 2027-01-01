import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { wordOrHyphenRegex } from '../../utils/urls.js'

// Two feeds can share a first segment, as `/td` and `/td/feed`, and each has its own items. A
// segment that starts with `~`, as `~sources`, names no feed. A slash at the end redirects to a
// port that does not answer.
const checks = { feed: wordOrHyphenRegex }

const feeds = feedRows([
  {
    key: 'feed',
    main: '{scheme}://feedpress.me/{feed}/{subfeed}',
    aliases: ['{scheme}://feedpress.me/{feed}/{subfeed}.xml'],
  },
  {
    key: 'feed',
    main: '{scheme}://feedpress.me/{feed}',
    aliases: ['{scheme}://feedpress.me/{feed}.xml'],
  },
  { key: 'feed', main: '{scheme}://feedpress.me/{feed}.json', format: 'json' },
])

// `type` picks no format, so every parameter is dropped.
export const feedpress = defineFeedUrls('feedpress', feeds, {
  checks,
  isFallThrough: true,
  lenient: { trailingSlash: true },
  isQueryKept: false,
})
