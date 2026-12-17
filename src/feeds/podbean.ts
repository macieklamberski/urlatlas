import { hosts } from '../pages/podbean.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feedHosts = { ...hosts, exact: ['s3.amazonaws.com'] }

const feeds = feedRows([
  {
    key: 'podcast',
    main: '{scheme}://feed.podbean.com/{show}/feed.xml',
    aliases: [
      // The feed host's S3 bucket serves the same feed. S3 is shared, so the bucket segment is
      // literal.
      '{scheme}://s3.amazonaws.com/feed.podbean.com/{show}/feed.xml',
      // A second feed host, which redirects to the feed host under the same show.
      '{scheme}://feedsrc.podbean.com/{show}/feed.xml',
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
  { key: 'latest', main: '{scheme}://feed.podbean.com/{show}/last1/feed.xml' },
])

export const podbean = defineFeedUrls('podbean', feeds, { hosts: feedHosts })
