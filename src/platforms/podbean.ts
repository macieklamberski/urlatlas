import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

const hosts = { tenant: ['podbean.com'] }

const feeds = feedRows([
  {
    key: 'podcast',
    main: 'https://feed.podbean.com/{show}/feed.xml',
    aliases: [
      // The feed host's S3 bucket serves the same feed. S3 is shared, so the bucket segment is
      // literal.
      'https://s3.amazonaws.com/feed.podbean.com/{show}/feed.xml',
      // A second feed host, which redirects to the feed host under the same show.
      'https://feedsrc.podbean.com/{show}/feed.xml',
      // The show's old feed path redirects to the feed host under the same show, 3 of 3 shows
      // probed. The host spelling builds the feed from a show page.
      '{scheme}://{show}.podbean.com/feed.xml',
      '{scheme}://{host}/feed.xml',
      // Older paths on the show's host redirect the same way, the latest episode's path included:
      // it lands on the whole feed, not on the latest episode.
      '{scheme}://{show}.podbean.com/feed/',
      '{scheme}://{show}.podbean.com/feed',
      '{scheme}://{show}.podbean.com/last1/feed.xml',
    ],
  },
  // The show's feed cut to its latest episode. No other count is served: `last2` and `last5`
  // redirect away.
  { key: 'latest', main: 'https://feed.podbean.com/{show}/last1/feed.xml' },
])

// The feed hosts serve every show by path, so their labels name no show.
const pages = urlRows([
  {
    key: 'feedHost',
    main: 'https://feed.podbean.com{/tail*}',
    aliases: ['https://feedsrc.podbean.com{/tail*}'],
  },
  { key: 'podcast', main: 'https://{show}.podbean.com{/tail*}' },
])

export const podbean = definePlatform({
  hosts,
  feeds: defineFeedUrls('podbean', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
})
