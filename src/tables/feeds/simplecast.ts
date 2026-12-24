import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex, wordRegex } from '../../utils/urls.js'

// A feed token is letters in either case, digits and underscores, and another case is another
// token. A legacy feed id is digits.
const checks = { token: wordRegex, legacyId: digitsRegex }

const feeds = feedRows([
  { key: 'podcast', main: '{scheme}://feeds.simplecast.com/{token}' },
  // The old numeric feed answers 301 to the show's current feed, on the token host or off the
  // platform. No page names the id, so the row is claimed and never built.
  { key: 'podcast', main: '{scheme}://rss.simplecast.com/podcasts/{legacyId}/rss' },
])

export const simplecast = defineFeedUrls('simplecast', feeds, { checks })
