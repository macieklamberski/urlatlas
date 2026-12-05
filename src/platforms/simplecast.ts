import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { digitsRegex, wordRegex } from '../utils/urls.js'

const hosts = { tenant: ['simplecast.com', 'simplecast.fm'] }

// A feed token is letters in either case, digits and underscores, and another case is another
// token. A legacy feed id is digits.
const checks = { token: wordRegex, legacyId: digitsRegex }

const feeds = feedRows([
  { key: 'podcast', main: 'https://feeds.simplecast.com/{token}' },
  // The old numeric feed answers 301 to the show's current feed, on the token host or off the
  // platform. No page names the id, so the row is claimed and never built.
  { key: 'podcast', main: 'https://rss.simplecast.com/podcasts/{legacyId}/rss' },
])

// The feed hosts serve every show by path, so their labels name no show. A show page links no
// feed, and its token comes only from Simplecast's API.
const pages = urlRows([
  { key: 'feedHost', main: 'https://feeds.simplecast.com{/tail*}' },
  { key: 'feedHost', main: 'https://rss.simplecast.com{/tail*}' },
  {
    key: 'show',
    main: '{scheme}://{show}.simplecast.com{/tail*}',
    // The retired host answers 301 to the show's site, label kept, for a show that lived there.
    aliases: ['{scheme}://{show}.simplecast.fm{/tail*}'],
  },
])

export const simplecast = definePlatform({
  hosts,
  feeds: defineFeedUrls('simplecast', feeds, { checks }),
  pages: definePageUrls(pages),
})
